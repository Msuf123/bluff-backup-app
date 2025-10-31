import {
  BackHandler,
  Button,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
  View,
  AppState,
  Text,
} from "react-native";
import CenterTable from "./CenterTable/CenterTable";
import React, {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  StackActions,
  useFocusEffect,
  useNavigation,
} from "@react-navigation/native";
import * as ScreenOrientation from "expo-screen-orientation";

import { StatusBar } from "expo-status-bar";
import TopBar from "./TobBar/TopBar";
const { useAtom } = require("jotai");

import {
  playerGameArea,
  playersGameTableInfo,
  webScoket,
  scroeBoard,
  atHome,
  userCardPostion,
  centerTablePostion,
  displayAnimation,
  toPostionOfCardAnimationThrow,
  formPostionOfCardAnimaitonThrow,
} from "../AppState/AppState";
import ScoreBoard from "./EndingScoreBoard/ScoreBoard";
import AnimatedThrowCard from "./CenterTable/AnimatedThrowCard";
import Spinner from "../GobalComponent/Spinner/Spinner";

export default function PlayArea() {
  //const nav = useNavigation();
  const [loaidng, setLoading] = useState(true);
  const [scoreBoardBol, ss] = useAtom(scroeBoard);
  const [ws] = useAtom(webScoket);
  const [userInfo] = useAtom(playerGameArea);
  const orientationLocked = useRef(false);
  const [playersGameTableInfoState] = useAtom(playersGameTableInfo);
  const [atHOme, setAthOme] = useAtom(atHome);

  const [toPostion] = useAtom(toPostionOfCardAnimationThrow);
  const [formPostion] = useAtom(formPostionOfCardAnimaitonThrow);
  const [displayCardThrowAnimation, setDiaplayA] = useAtom(displayAnimation);
  const lockToLandscape = async () => {
    try {
      console.log("Attempting to lock to landscape...");
      await ScreenOrientation.lockAsync(
        ScreenOrientation.OrientationLock.LANDSCAPE
      );
      console.log("🔒 Successfully locked to LANDSCAPE");
    } catch (err) {
      console.error("❌ Orientation lock error:", err);
    }
  };
  useEffect(() => {
    if (Platform.OS !== "web") {
      lockToLandscape();
    }

    if (ws && userInfo.leader === userInfo.yourEmail) {
      ws.send(JSON.stringify({ action: "getPlayGroundDetails" }));
    } else {
      // Toast.show({
      //   type: "error",
      //   text1: "Error Connecting",
      //   text2: "Connection can't be found",
      // });
    }
    return () => {
      if (ws) {
        ws.close("1232", "jl");
      }
    };
  }, []);
  useEffect(() => {
    if (playersGameTableInfoState) {
      setLoading(false);
    }
    // else {
    //   //Testing only
    //   setLoading(false);
    // }
  }, [playersGameTableInfoState]);
  useEffect(() => {
    console.log("The banner is ", scoreBoardBol);
    ss(false);
    return () => {
      //i am calling this so that i can call a callback at the home componet which will rotate screen to protrait
      setAthOme((org) => !org);
    };
  }, []);
  return (
    <>
      {!loaidng ? (
        <>
          <View style={{ flex: 1, justifyContent: "start", paddingTop: 0 }}>
            <TopBar></TopBar>

            <StatusBar hidden={true}></StatusBar>
            {displayCardThrowAnimation ? (
              <AnimatedThrowCard
                toPos={toPostion}
                fromPos={formPostion}
              ></AnimatedThrowCard>
            ) : null}
            <CenterTable></CenterTable>
          </View>
          {scoreBoardBol ? <ScoreBoard></ScoreBoard> : null}
        </>
      ) : (
        <Spinner></Spinner>
      )}
    </>
  );
}
const style = StyleSheet.create({
  div: {
    height: "7%",
    width: "100%",
    margin: 0,
    backgroundColor: "transparent",
  },
});
