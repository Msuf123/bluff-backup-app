import {
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button, Platform, StyleSheet, Text, View } from "react-native";
import * as SecureStore from "expo-secure-store";
import PopUpCounter from "./ChildComponents/PlayerCard/PopUpCounter/PopUpCounter";

import Toast from "react-native-toast-message";

import { useNavigation, useRoute } from "@react-navigation/native";
import RoomInfo from "./ChildComponents/RoomInfo/RoomInfo";
import ParentPlayerCard from "./ChildComponents/PlayerCard/ParentPlayerCard";
import ReadyButton from "./ChildComponents/RedyButton/RedyButton";
// import { useAtom } from "jotai";
const { useAtom, getDefaultStore } = require("jotai");
import {
  authAtom,
  backendUrlAtom,
  centerTablePostion,
  displayAnimation,
  formPostionOfCardAnimaitonThrow,
  iceConfig,
  micLoading,
  micMediaStream,
  micState,
  micStateGlobalPermission,
  numberOfTimeGolobalPermissionClicked,
  peerConnectionDbs,
  playerCardChooseOnGameTable,
  playerGameArea,
  playersGameTableInfo,
  prevUserCardPosition,
  remoteAudio,
  scorePlayer,
  scroeBoard,
  throwCardsButtonStatus,
  toPostionOfCardAnimationThrow,
  userCardPostion,
  webScoket,
} from "../AppState/AppState";
import Spinner from "../GobalComponent/Spinner/Spinner";
import getIces from "./GetIces";
import { AudioModule } from "expo-audio";
import MicPermission from "../GlobalFunctions/MicPermission";
import makeOffer from "../GlobalFunctions/WebRtcFunctions/makeOffer";
import answerOffer from "../GlobalFunctions/WebRtcFunctions/answerOffer";
import handelIcesOffer from "../GlobalFunctions/WebRtcFunctions/handelIceOffer";
import handelIncommingAnswer from "../GlobalFunctions/WebRtcFunctions/handleAnswer";

export default function Lobby() {
  const store = getDefaultStore();
  const [webScoketCon, setWebSocketCon] = useAtom(webScoket);
  const [connectionEstablised, setConnectionEstablishd] = useState(false);
  const [urls] = useAtom(backendUrlAtom);
  const [authS, setAuth] = useAtom(authAtom);
  const [playerTableInfoState, setPlayerTableInfo] =
    useAtom(playersGameTableInfo);
  const [cardChooseSatate, setCardChoose] = useAtom(
    playerCardChooseOnGameTable
  );
  const [playerGameAreaState, setPlayerGameArea] = useAtom(playerGameArea);
  const [micLoadingState, setMicLoadingState] = useAtom(micLoading);
  let token = null;
  if (Platform.OS !== "web") {
    token = SecureStore.getItem("Tokenmama");
  } else {
    token = null;
  }
  const nav = useNavigation();
  const router = useRoute();
  const type = router.params;
  const wss = useRef();
  const [thorwCardButton, setThrowCArdButton] = useAtom(throwCardsButtonStatus);
  const playerTableInfoRef = useRef(playerTableInfoState);
  const [scroeBoardDisplay, setScoreBoardDisplay] = useAtom(scroeBoard);
  const [playerScoreOrder, setPlayerScoreOrder] = useAtom(scorePlayer);
  const [top, setToP] = useAtom(toPostionOfCardAnimationThrow);
  const [_, setFromP] = useAtom(formPostionOfCardAnimaitonThrow);
  // const [userCard] = useAtom(userCardPostion);
  // const [centerTable] = useAtom(centerTablePostion);
  const [_ices, setIces] = useAtom(iceConfig);
  const [dispalyA, setDiaplayA] = useAtom(displayAnimation);
  const [micStates, setMicState] = useAtom(micState);

  const [peerConnectionDbsState, setPeerConnectionState] =
    useAtom(peerConnectionDbs);
  const [micMediaStreams, setMicMediaStreamState] = useAtom(micMediaStream);
  const [micStateGloablPermissions, setMicStateGlobalPermission] = useAtom(
    micStateGlobalPermission
  );
  const [
    numberOfTimeGolobalPermissionClickedState,
    setNumberOfTimeGolobalPermissionClicked,
  ] = useAtom(numberOfTimeGolobalPermissionClicked);
  useEffect(() => {
    playerTableInfoRef.current = playerTableInfoState;
  }, [playerTableInfoState]);

  function animateIfReady(order, isBluff) {
    const userCard = store.get(userCardPostion);
    const centerTable = store.get(centerTablePostion);
    const previousCardAnimation = store.get(prevUserCardPosition);
    if (
      userCard &&
      centerTable &&
      typeof userCard.measure === "function" &&
      typeof centerTable.measure === "function"
    ) {
      (() => {
        userCard.measure((fx, fy, width, height, px, py) => {
          const fromPos = { x: px, y: py };

          centerTable.measure((cfx, cfy, cwidth, cheight, cpx, cpy) => {
            const toPos = {
              x: cpx + cwidth / 2 - 30,
              y: cpy + cheight / 2 - 45,
            };

            console.log("Animation start");
            console.log(toPos, fromPos, "Valeus");
            //So that if user says show then and cards are corret we will sned cards form table to the user
            if (order) {
              setFromP(fromPos);
              setToP(toPos);
              setDiaplayA(true);
            } else {
              setFromP(toPos);
              setToP(fromPos);
              setDiaplayA(true);
            }
          });
        });
      })();
    }
  }
  useEffect(() => {
    let webScoket = null;
    function createRoom(parentUrl, token, nav) {
      let url = (
        parentUrl +
        "/room?action=create&platform=" +
        Platform.OS +
        "&token=" +
        token
      ).replace("http", "ws");
      if (type) {
        if (type.action === "join") {
          url = (
            parentUrl +
            "/room?action=join&platform=" +
            Platform.OS +
            "&token=" +
            token +
            "&roomNumber=" +
            type.roomNumber
          ).replace("http", "ws");
        }
      }

      webScoket = new WebSocket(url);

      setWebSocketCon(webScoket);
      wss.current = webScoket;
      webScoket.onopen = () => {
        console.log("connection establiesd of websocket ");
      };

      webScoket.onmessage = (e) => {
        let data = JSON.parse(e.data);
        const micMediaStreamState = store.get(micMediaStream); //add stream here
        const ices = store.get(iceConfig);
        const pcDbs = store.get(peerConnectionDbs);
        const remoteAudios = store.get(remoteAudio);

        setThrowCArdButton(false);

        if (data.status === 201 || data.status === 202) {
          setPlayerGameArea(data.data);

          setConnectionEstablishd(true);
          console.log(data.status, "code");
          if (data.status == 202) {
            console.log("Mkaing offer");
            makeOffer(
              data,
              ices,
              micMediaStreamState,
              setPeerConnectionState,
              Toast,
              webScoket,
              setMicLoadingState,
              remoteAudios
            );
          }
        }
        if (data.status === 1019) {
          //hadnle the incomming offer accordinly tell me steps what'as happening
          console.log("Got offer");
          answerOffer(
            ices,
            data,
            store,
            micMediaStreamState,
            webScoket,
            setPeerConnectionState,

            playerGameArea,
            remoteAudios,
            setMicLoadingState
          );
        }
        if (data.status === 1020) {
          //handle incomming answer
          console.log("gto answer");
          handelIncommingAnswer(Platform, data, pcDbs);
        }
        if (data.status === 1021) {
          console.log("Ice exchange");
          handelIcesOffer(Platform, data, pcDbs);
        }
        // if (data.status === 1023) {
        //   const { from, offer, roomNumber } = message;
        //   const pc = peerConnectionDbs[from]; // get the existing RTCPeerConnection

        //   if (!pc) {
        //     console.warn(
        //       "No existing connection found for renegotiation:",
        //       from
        //     );
        //     return;
        //   }

        //   pc.setRemoteDescription(new RTCSessionDescription(offer));
        //   const answer = pc.createAnswer();
        //   pc.setLocalDescription(answer);

        //   webSocket.send(
        //     JSON.stringify({
        //       action: "renegotiate-answer",
        //       from: yourEmail,
        //       to: from,
        //       answer,
        //       roomNumber,
        //     })
        //   );
        // }
        // if (data.status === 1024) {
        //   const { from, answer } = message;
        //   const pc = peerConnectionDbs[from];
        //   if (pc) {
        //     pc.setRemoteDescription(new RTCSessionDescription(answer));
        //     console.log("✅ Renegotiation complete with", from);
        //   }
        // }
        if (data.status === 203) {
          //updating only player array
          setPlayerGameArea((org) => ({
            ...org,
            players: [...data.data],
          }));
        }
        if (data.status === 300) {
          nav.navigate("PlayTabel");
        }
        if (data.status === 301) {
          setPlayerTableInfo(data);

          if (data.yourName === data.currentPlayer) {
          } else {
            setCardChoose(false);
          }
        }
        if (data.status === 1013) {
          setPlayerTableInfo((org) => ({
            ...org,
            throwAreaCards: data.data.throwAreaCards,
            currentPlayer: data.data.nextPlayer,
            cards: data.data.hasOwnProperty("remainingCards")
              ? data.data.remainingCards
              : org?.cards ?? [],
          }));
          console.log("Tryuing ot run ");
          animateIfReady();
          if (playerTableInfoRef.current.yourName !== data.data.nextPlayer) {
            setCardChoose(false);
          }
        }
        if (data.status === 1014) {
          setPlayerTableInfo((org) => ({
            ...org,
            throwAreaCards: data.data.throwAreaCards,
            currentPlayer: data.data.nextPlayer,
            cards: data.data.hasOwnProperty("remainingCards")
              ? data.data.remainingCards
              : org?.cards ?? [],
          }));
          if (!data.data.isBluff) {
            console.log("User cards were correct");
            animateIfReady(true);
          } else {
            console.log("User cards were not correct");
          }
        }
        if (data.status === 1016) {
          setPlayerTableInfo((org) => ({
            ...org,
            throwAreaCards: data.data.throwAreaCards,
            currentPlayer: data.data.nextPlayer,
            cards: data.data.hasOwnProperty("remainingCards")
              ? data.data.remainingCards
              : org?.cards ?? [],
          }));
        }
        if (data.status === 1017) {
          Toast.show({
            type: "success",
            text1: data.data.msg,
          });
        }
        if (data.status === 1015) {
          console.log(data);
          Toast.show({
            type: "error",
            text1: data.data.msg,
            text2: data.data.msgTwo,
          });
        }
        if (data.status === 1012) {
          console.log(data);
          Toast.show({
            type: "error",
            text1: "Something went wrong",
            text2: "Try agian later",
          });
        }
        if (data.status === 1018) {
          //means match has ended
          console.log("Hi");
          setScoreBoardDisplay(true);
          setPlayerScoreOrder(data.data.playerWinOrder);
        }

        webScoket.onerror = (ev) => {
          Toast.show({
            type: "error",
            text1: "Unable to reach Server",
            text2: "Please try again later",
          });
          nav.navigate("Home");
        };
      };
      webScoket.onclose = (ev) => {
        if (ev.code === 1002) {
          Toast.show({
            type: "error",
            text1: "Can't create room",
            text2: "Please try again later",
          });
        }
        if (ev.code === 1008) {
          Toast.show({
            type: "error",
            text1: "You are not logged-in",
            text2: "Try logging in agian and retry",
          });
          setAuth(false);
        }
        // nav.navigate("Home");
      };
    }
    createRoom(urls, token, nav);
  }, []);
  useLayoutEffect(() => {
    const micStateGloablPermissions = store.get(micStateGlobalPermission);
    const numberOfTimeGolobalPermissionClickedState = store.get(
      numberOfTimeGolobalPermissionClicked
    );
    const micStates = store.get(micState);
    console.log("thes tate is not cingl dude", micStateGloablPermissions);
    const peerConnectionDbsState = store.get(peerConnectionDbs);
    MicPermission(
      micStateGloablPermissions,
      setMicStateGlobalPermission,
      numberOfTimeGolobalPermissionClickedState,
      setNumberOfTimeGolobalPermissionClicked,
      micStates,
      setMicState,
      setMicMediaStreamState,
      peerConnectionDbsState
    );
  }, []);

  return (
    <>
      {connectionEstablised ? (
        <View style={style.div}>
          <RoomInfo></RoomInfo>
          <ParentPlayerCard></ParentPlayerCard>
          <ReadyButton webScoket={wss.current}></ReadyButton>
        </View>
      ) : (
        <Spinner></Spinner>
      )}
    </>
  );
}
const style = StyleSheet.create({
  div: {
    flex: 1,
  },
});
