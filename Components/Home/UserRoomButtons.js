import { Platform, StyleSheet, View } from "react-native";

import { useEffect, useState } from "react";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { backendUrlAtom, remoteAudio } from "../AppState/AppState";
import GButton from "../GlobalComponent/Button/GButton";
import { useNavigation } from "@react-navigation/native";
import HomeJoinButtons from "./HomeButtons/HomeButtons";
import { useUserSignedIn } from "../../Hooks/useUserSignedIn";
import { initRemoteAudio } from "../GlobalFunctions/WebRtcFunctions/audoElement";
export default function UserRoomButtons({ popup, setPopUp }) {
  const [loadingOne, setLoadingOne] = useState(false);
  const [loadingTwo, setLoaidngTwo] = useState(false);
  const [parentUrl] = useAtom(backendUrlAtom);
  const [loadingState, authApp] = useUserSignedIn();
  const [audio, ss] = useAtom(remoteAudio);
  const nav = useNavigation();
  useEffect(() => {
    console.log(authApp, "auth value");
  }, [authApp]);
  useEffect(() => {
    if (audio && Platform.OS === "web") {
      audio.muted = false;
      audio.play().catch((e) => console.error("Play failed:", e));
    }
  }, [audio]); // runs once the audio element is set
  return (
    <View style={[style.div, Platform.OS == "web" ? { paddingTop: "5%" } : {}]}>
      <HomeJoinButtons
        text={"Join"}
        loading={loadingOne}
        setLoading={setLoadingOne}
        showImage={!authApp}
        authStateLoading={loadingState}
        onClick={() => {
          setLoadingOne(true);
          if (authApp) {
            setPopUp(true);
            setLoadingOne(false);
            initRemoteAudio(ss);
          } else {
            nav.navigate("login");
            setLoadingOne(false);
          }
        }}
      ></HomeJoinButtons>
      <HomeJoinButtons
        text={"Create"}
        loading={loadingTwo}
        setLoading={setLoaidngTwo}
        showImage={!authApp}
        authStateLoading={loadingState}
        onClick={() => {
          if (authApp) {
            nav.navigate("Lobby");
            initRemoteAudio(ss);
          } else {
            nav.navigate("login");
          }
        }}
      ></HomeJoinButtons>
    </View>
  );
}
const style = StyleSheet.create({
  div: {
    justifyContent: "start",
    alignItems: "center",
    paddingTop: "60%",
    width: 150,
    height: 150,
    backgroundColor: "transparent",
  },
});
