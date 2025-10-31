import * as ScreenOrientation from "expo-screen-orientation";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import UserRoomButtons from "./UserRoomButtons";
import JoinPopUp from "./JoinPopUp/JoinPopUp";
import { useUserSignedIn } from "../../Hooks/useUserSignedIn";
import { Button, Platform, Text, View } from "react-native";
const { useAtom } = require("jotai");
import {
  atHome,
  authAtom,
  micMediaStream,
  micStateGlobalPermission,
  peerConnectionDbs,
  webScoket,
} from "../AppState/AppState";
import Spinner from "../GobalComponent/Spinner/Spinner";
import HomeBackGround from "./HomeBackground/HomeBackGround";
import PorfileIcon from "../Profile/ProfileIcon";
import { cleanupPeerConnections } from "../GlobalFunctions/WebRtcFunctions/cleanUpVoiceCommunicaiton";
export default function Home() {
  const [joinPopUp, setJoinPopUp] = useState(false);
  const [loading, setLoading] = useState(true);
  const nav = useNavigation();
  const [displayLobby, stateAuth] = useUserSignedIn();
  const [atHOme] = useAtom(atHome);
  const [ws] = useAtom(webScoket);
  const [pcStateConnectionDBs, setPcStateDbs] = useAtom(peerConnectionDbs);
  const [micMediaStreamState, micMediaStreamStateSet] = useAtom(micMediaStream);
  const [micStateGloablPermissions, setMicStateGlobalPermission] = useAtom(
    micStateGlobalPermission
  );
  useEffect(() => {
    setLoading(displayLobby);
  }, [displayLobby]);
  useEffect(() => {
    if (Platform.OS === "android" || Platform.OS === "ios") {
      if (micMediaStreamState) {
        micMediaStreamState.getTracks().forEach((track) => track.stop());
        micMediaStreamStateSet(null);
      }
      setMicStateGlobalPermission(false);
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
    }
  }, [atHOme]);
  useFocusEffect(
    useCallback(() => {
      if (ws) {
        ws.close();
      }
      cleanupPeerConnections(pcStateConnectionDBs);
    })
  );

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      {loading ? null : <PorfileIcon></PorfileIcon>}
      {loading ? (
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <Spinner></Spinner>
        </View>
      ) : (
        <></>
      )}
      {!loading ? (
        <HomeBackGround>
          <UserRoomButtons
            setPopUp={setJoinPopUp}
            popup={setJoinPopUp}
          ></UserRoomButtons>
        </HomeBackGround>
      ) : (
        <></>
      )}
      {joinPopUp ? <JoinPopUp changeState={setJoinPopUp}></JoinPopUp> : <></>}
    </View>
  );
}
