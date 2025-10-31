// import { use, useEffect, useRef, useState } from "react";
// import { Button, Platform, StyleSheet, Text, View } from "react-native";
// import * as SecureStore from "expo-secure-store";

// import Toast from "react-native-toast-message";

// import { useNavigation, useRoute } from "@react-navigation/native";
// import RoomInfo from "./ChildComponents/RoomInfo/RoomInfo";
// import ParentPlayerCard from "./ChildComponents/PlayerCard/ParentPlayerCard";
// import ReadyButton from "./ChildComponents/RedyButton/RedyButton";
// // import { useAtom } from "jotai";
// const { useAtom, getDefaultStore } = require("jotai");
// import {
//   animationDbs,
//   authAtom,
//   backendUrlAtom,
//   centerTablePostion,
//   displayAnimation,
//   formPostionOfCardAnimaitonThrow,
//   iceConfig,
//   micState,
//   peerConnectionDbs,
//   playerCardChooseOnGameTable,
//   playerGameArea,
//   playersGameTableInfo,
//   prevUserCardPosition,
//   rtc,
//   scorePlayer,
//   scroeBoard,
//   streamInfo,
//   throwCardsButtonStatus,
//   toPostionOfCardAnimationThrow,
//   userCardPostion,
//   webScoket,
// } from "../AppState/AppState";
// import Spinner from "../GobalComponent/Spinner/Spinner";
// import MicMessage from "./ChildComponents/PlayerCard/MicMessage";
// import { animateIfReady } from "./ShortFunctions/AnimateIfReady";
// import makeOffer from "./WebRtcFunctions/CreateOffer";
// import answerOffer from "./WebRtcFunctions/AnswerOffer";
// import handelIncommingAnswer from "./WebRtcFunctions/HandelAnswer";
// import handelIcesOffer from "./WebRtcFunctions/HandelIcesOffer";
// import { dropVoiceCommunication } from "./WebRtcFunctions/DropConnection";
// const InCallManager = require("react-native-incall-manager").default;
// export default function Lobby() {
//   const store = getDefaultStore();
//   const [webScoketCon, setWebSocketCon] = useAtom(webScoket);
//   const [connectionEstablised, setConnectionEstablishd] = useState(false);
//   const [urls] = useAtom(backendUrlAtom);
//   const [authS, setAuth] = useAtom(authAtom);
//   const [playerTableInfoState, setPlayerTableInfo] =
//     useAtom(playersGameTableInfo);
//   const [cardChooseSatate, setCardChoose] = useAtom(
//     playerCardChooseOnGameTable
//   );
//   const [playerGameAreaState, setPlayerGameArea] = useAtom(playerGameArea);
//   let token = null;
//   if (Platform.OS !== "web") {
//     token = SecureStore.getItem("Tokenmama");
//   } else {
//     token = null;
//   }
//   const nav = useNavigation();
//   const router = useRoute();
//   const type = router.params;

//   const wss = useRef();
//   const [thorwCardButton, setThrowCArdButton] = useAtom(throwCardsButtonStatus);
//   const playerTableInfoRef = useRef(playerTableInfoState);
//   const [scroeBoardDisplay, setScoreBoardDisplay] = useAtom(scroeBoard);
//   const [playerScoreOrder, setPlayerScoreOrder] = useAtom(scorePlayer);
//   const [top, setToP] = useAtom(toPostionOfCardAnimationThrow);
//   const [_, setFromP] = useAtom(formPostionOfCardAnimaitonThrow);
//   const peerConnections = useRef({});
//   const [rtcObj, setRtcObj] = useAtom(rtc);

//   const [_s, setPeerConnectionState] = useAtom(peerConnectionDbs);
//   const [dispalyA, setDiaplayA] = useAtom(displayAnimation);
//   const [mic, setMic] = useAtom(micState);
//   const [_k, setStreamInfoOfMic] = useAtom(streamInfo);
//   useEffect(() => {}, []);
//   useEffect(() => {
//     playerTableInfoRef.current = playerTableInfoState;
//   }, [playerTableInfoState]);

//   // useEffect(() => {
//   //   let webScoket = null;
//   //   function createRoom(parentUrl, token, nav) {
//   //     let url = (
//   //       parentUrl +
//   //       "/room?action=create&platform=" +
//   //       Platform.OS +
//   //       "&token=" +
//   //       token
//   //     ).replace("http", "ws");
//   //     if (type) {
//   //       if (type.action === "join") {
//   //         url = (
//   //           parentUrl +
//   //           "/room?action=join&platform=" +
//   //           Platform.OS +
//   //           "&token=" +
//   //           token +
//   //           "&roomNumber=" +
//   //           type.roomNumber
//   //         ).replace("http", "ws");
//   //       }
//   //     }
//   //     console.log(url);
//   //     webScoket = new WebSocket(url);

//   //     setWebSocketCon(webScoket);
//   //     wss.current = webScoket;
//   //     webScoket.onopen = () => {
//   //       console.log("connection establiesd");
//   //     };

//   //     webScoket.onmessage = (e) => {
//   //       let data = JSON.parse(e.data);
//   //       const ices = store.get(iceConfig);
//   //       const micStream = store.get(streamInfo);
//   //       const userCard = store.get(userCardPostion);
//   //       const { table: centerTable, ...restPropertiesAnimationDbs } =
//   //         store.get(animationDbs);
//   //       const pcDbs = store.get(peerConnectionDbs);
//   //       setThrowCArdButton(false);
//   //       if (data.status === 1023) {
//   //         nav.popTo("Home");
//   //       }
//   //       if (data.status === 201 || data.status === 202) {
//   //         setPlayerGameArea(data.data);
//   //         console.log("connection here is her ishte proofe", e.data);
//   //         setConnectionEstablishd(true);
//   //         if (data.status == 202) {
//   //           makeOffer(
//   //             Platform,
//   //             data,
//   //             ices,
//   //             micStream,
//   //             setPeerConnectionState,
//   //             Toast,
//   //             webScoket
//   //           );
//   //         }
//   //       }
//   //       if (data.status === 1019) {
//   //         //hadnle the incomming offer accordinly tell me steps what'as happening
//   //         answerOffer(
//   //           Platform,
//   //           ices,
//   //           data,
//   //           micStream,
//   //           webScoket,
//   //           setPeerConnectionState,
//   //           store,
//   //           playerGameArea
//   //         );
//   //       }
//   //       if (data.status === 1020) {
//   //         //handle incomming answer
//   //         handelIncommingAnswer(Platform, data, pcDbs);
//   //       }

//   //       if (data.status === 1021) {
//   //         handelIcesOffer(Platform, data, pcDbs);
//   //       }

//   //       if (data.status === 203) {
//   //         //updating only player array
//   //         setPlayerGameArea((org) => ({
//   //           ...org,
//   //           players: [...data.data],
//   //         }));
//   //       }
//   //       if (data.status === 300) {
//   //         nav.navigate("PlayTabel");
//   //       }
//   //       if (data.status === 301) {
//   //         setPlayerTableInfo(data);

//   //         if (data.yourName === data.currentPlayer) {
//   //         } else {
//   //           console.log("I am nto a lede so setCarChoose(False)");
//   //           setCardChoose(false);
//   //         }
//   //       }
//   //       if (data.status === 302) {
//   //         console.log(data.data);
//   //         setPlayerTableInfo((org) => ({ ...org, ...data.data }));
//   //       }
//   //       if (data.status === 1013) {
//   //         const personWhoThrewTheCards =
//   //           data.data.throwAreaCards.playerWhoThrewLatestCard;
//   //         if (data.data.animation) {
//   //           setTimeout(() => {
//   //             setPlayerTableInfo((org) => ({
//   //               ...org,
//   //               throwAreaCards: data.data.throwAreaCards,
//   //               currentPlayer: data.data.nextPlayer,
//   //               cards: data.data.hasOwnProperty("remainingCards")
//   //                 ? data.data.remainingCards
//   //                 : org?.cards ?? [],
//   //             }));
//   //           }, 700);
//   //         } else {
//   //           setPlayerTableInfo((org) => ({
//   //             ...org,
//   //             throwAreaCards: data.data.throwAreaCards,
//   //             currentPlayer: data.data.nextPlayer,
//   //             cards: data.data.hasOwnProperty("remainingCards")
//   //               ? data.data.remainingCards
//   //               : org?.cards ?? [],
//   //           }));
//   //         }

//   //         if (data.data.animation) {
//   //           animateIfReady(
//   //             true,
//   //             restPropertiesAnimationDbs[personWhoThrewTheCards],
//   //             centerTable,
//   //             setFromP,
//   //             setToP,
//   //             setDiaplayA
//   //           );
//   //         }
//   //         if (playerTableInfoRef.current.yourName !== data.data.nextPlayer) {
//   //           setCardChoose(false);
//   //         }
//   //       }
//   //       if (data.status === 1014) {
//   //         setPlayerTableInfo((org) => ({
//   //           ...org,
//   //           throwAreaCards: { ...org.throwAreaCards, totalNumberOfCards: 0 },
//   //         }));
//   //         setTimeout(() => {
//   //           setPlayerTableInfo((org) => ({
//   //             ...org,
//   //             throwAreaCards: data.data.throwAreaCards,
//   //             currentPlayer: data.data.nextPlayer,
//   //             cards: data.data.hasOwnProperty("remainingCards")
//   //               ? data.data.remainingCards
//   //               : org?.cards ?? [],
//   //           }));
//   //         }, 700);
//   //         const allStateForPlyersLobby = store.get(playerGameArea);
//   //         const yourEmailID = allStateForPlyersLobby.yourEmail;
//   //         if (!data.data.isBluff) {
//   //           if (yourEmailID === data.data.personWhoCalledShow) {
//   //             Toast.show({
//   //               type: "info",
//   //               text1: "Cards were correct you receive all the cards",
//   //             });
//   //           } else {
//   //             animateIfReady(
//   //               false,
//   //               restPropertiesAnimationDbs[data.data.personWhoCalledShow],
//   //               centerTable,
//   //               setFromP,
//   //               setToP,
//   //               setDiaplayA
//   //             );
//   //           }
//   //         } else {
//   //           //only show animaiton to the user who'e card were not the latest
//   //           //thre person who threw the cards can't see this animaiton

//   //           if (data.data.animation) {
//   //             if (data.data.isBluff) {
//   //               //user has lied so sending all the cards to previous email
//   //               if (
//   //                 data.data.hasOwnProperty("userLeft") &&
//   //                 data.data.userLeft !== null
//   //               ) {
//   //                 Toast.show({
//   //                   type: "info",
//   //                   text1: `${data.data.userLeft} left the game`,
//   //                   text2: "Cards were wrong throwing out of table",
//   //                 });
//   //               } else {
//   //                 animateIfReady(
//   //                   false,
//   //                   restPropertiesAnimationDbs[
//   //                     data.data.previousPlayerWhoThrewTheCards
//   //                   ],
//   //                   centerTable,
//   //                   setFromP,
//   //                   setToP,
//   //                   setDiaplayA
//   //                 );
//   //               }
//   //             }
//   //           } else {
//   //             Toast.show({
//   //               text1: "You receive all cards",
//   //               text2: "They were incorrect",
//   //               type: "info",
//   //             });
//   //           }
//   //         }
//   //       }
//   //       if (data.status === 1016) {
//   //         setPlayerTableInfo((org) => ({
//   //           ...org,
//   //           throwAreaCards: data.data.throwAreaCards,
//   //           currentPlayer: data.data.nextPlayer,
//   //           cards: data.data.hasOwnProperty("remainingCards")
//   //             ? data.data.remainingCards
//   //             : org?.cards ?? [],
//   //         }));
//   //       }

//   //       if (data.status === 1017) {
//   //         Toast.show({
//   //           type: "success",
//   //           text1: data.data.msg,
//   //         });
//   //       }
//   //       if (data.status === 1015) {
//   //         console.log(data);
//   //         Toast.show({
//   //           type: "error",
//   //           text1: data.data.msg,
//   //           text2: data.data.msgTwo,
//   //         });
//   //       }
//   //       if (data.status === 1012) {
//   //         console.log(data);
//   //         Toast.show({
//   //           type: "error",
//   //           text1: "Something went wrong",
//   //           text2: "Try agian later",
//   //         });
//   //       }
//   //       if (data.status === 1018) {
//   //         //means match has ended
//   //         console.log(data, "Mathc neded");
//   //         setScoreBoardDisplay(true);
//   //         setPlayerScoreOrder(data.data.playerWinOrder);
//   //       }
//   //       if (data.status === 1022) {
//   //         setPlayerGameArea((org) => ({
//   //           ...org,
//   //           players: data.data,
//   //         }));
//   //       }

//   //       webScoket.onerror = (ev) => {
//   //         Toast.show({
//   //           type: "error",
//   //           text1: "Unable to reach Server",
//   //           text2: "Please try again later",
//   //         });
//   //         nav.popTo("Home");
//   //       };
//   //     };
//   //     webScoket.onclose = (ev) => {
//   //       if (ev.code === 1002) {
//   //         console.log(ev);
//   //         Toast.show({
//   //           type: "error",
//   //           text1: "Can't create or room",
//   //           text2: "Please try again later",
//   //         });
//   //         nav.popTo("Home");
//   //       }
//   //       if (ev.code === 1008) {
//   //         Toast.show({
//   //           type: "error",
//   //           text1: "You are not logged-in",
//   //           text2: "Try logging in agian and retry",
//   //         });
//   //         nav.popTo("Home");
//   //         setAuth(false);
//   //       }
//   //       // nav.navigate("Home");
//   //     };
//   //   }
//   //   createRoom(urls, token, nav);
//   //   //InCallManager.setSpeakerphoneOn(true);
//   //   return () => {
//   //     const pcDbs = store.get(peerConnectionDbs);
//   //     const allStateForPlyersLobby = store.get(playerGameArea);
//   //     const yourEmailID = allStateForPlyersLobby.yourEmail;
//   //     const micStream = store.get(streamInfo);
//   //     dropVoiceCommunication(
//   //       pcDbs,
//   //       yourEmailID,
//   //       micStream,
//   //       setPeerConnectionState,
//   //       setStreamInfoOfMic
//   //     );
//   //     if (wss.current) wss.current.close("3002", "jl");
//   //   };
//   // }, []);
//   return (
//     <>
//       {connectionEstablised ? (
//         <>
//           <View style={style.div}>
//             <RoomInfo></RoomInfo>
//             <ParentPlayerCard></ParentPlayerCard>
//             <ReadyButton webScoket={wss.current}></ReadyButton>
//           </View>
//         </>
//       ) : (
//         <Spinner></Spinner>
//       )}
//     </>
//   );
// }
// const style = StyleSheet.create({
//   div: {
//     flex: 1,
//   },
// });
