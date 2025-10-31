import { ImageBackground, StyleSheet, View } from "react-native";
import AnimatedThrowCard from "../../PlayArea/CenterTable/AnimatedThrowCard";
import CenterTable from "../../PlayArea/CenterTable/CenterTable";
import { useCallback, useEffect, useState } from "react";
import { Image } from "react-native";
import {
  centerTablePostion,
  displayAnimation,
  formPostionOfCardAnimaitonThrow,
  toPostionOfCardAnimationThrow,
  userCardPostion,
} from "../../AppState/AppState";
import { animateIfReadySecondFunction } from "../../Lobby/aimateFunction";
import { useFocusEffect } from "@react-navigation/native";

const { useAtom, getDefaultStore } = require("jotai");
const originalImageSize = { width: 1920, height: 1080 };

export default function HomeBackGround({ children }) {
  const store = getDefaultStore();
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [scaledImageSize, setScaledImageSize] = useState({
    width: 0,
    height: 0,
  });
  const [animationState, setAnimationState] = useState({
    currentPlayer: "my@gm.co",
    yourName: "msy@gm.co",
    opponentDetails: [
      { opponentCards: 26, opponentName: "my@gm.co" },
      { opponentCards: 26, opponentName: "okay@gm.co" },
      { opponentCards: 26, opponentName: "nos@gm.co" },
    ],
  });
  const [displayCardThrowAnimation, setDisplayCardAnimaiton] =
    useAtom(displayAnimation);
  const [toPostion, setToP] = useAtom(toPostionOfCardAnimationThrow);
  const [formPostion, setFromP] = useAtom(formPostionOfCardAnimaitonThrow);
  useEffect(() => {
    if (containerSize.width && containerSize.height) {
      const { width: maxW, height: maxH } = containerSize;
      const imgAspectRatio = originalImageSize.width / originalImageSize.height;

      let finalW = maxW;
      let finalH = finalW / imgAspectRatio;

      if (finalH > maxH) {
        finalH = maxH;
        finalW = finalH * imgAspectRatio;
      }

      setScaledImageSize({ width: finalW, height: finalH });
    }
  }, [containerSize]);

  useFocusEffect(
    useCallback(() => {
      const intervalId = setInterval(() => {
        let randomPlayer = Math.floor(Math.random() * 3);
        let player = ["my@gm.co", "okay@gm.co", "nos@gm.co"];

        setAnimationState((org) => ({
          ...org,
          currentPlayer: player[randomPlayer],
        }));

        animateIfReadySecondFunction(
          true,
          setFromP,
          setToP,
          setDisplayCardAnimaiton,
          store,
          userCardPostion,
          centerTablePostion
        );
      }, 3000);

      return () => {
        clearInterval(intervalId);
      };
    }, []) // <-- keep dependencies minimal
  );

  return (
    <View style={style.div}>
      <Image
        source={require("@/assets/rummy.png")}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          setContainerSize({ width, height });
        }}
        style={{
          flex: 1,
          justifyContent: "start",
          paddingTop: 0,
          width: "100%",
          height: "100%",
          position: "absolute",
        }}
        resizeMode="contain"
      />
      <View
        style={{
          height: scaledImageSize.height,
          zIndex: 11,
          backgroundColor: "rgba(1, 1, 1, 0.5)",
          position: "absolute",
          width: scaledImageSize.width,
        }}
      ></View>
      <CenterTable
        dummyUsers={animationState}
        scaledImageSize={scaledImageSize}
      ></CenterTable>
      {displayCardThrowAnimation ? (
        <AnimatedThrowCard
          toPos={toPostion}
          fromPos={formPostion}
        ></AnimatedThrowCard>
      ) : null}
      <View
        style={[
          style.child,
          scaledImageSize.width < 646 ? { bottom: "20%" } : {},
        ]}
      >
        {children}
      </View>
    </View>
  );
}
const style = StyleSheet.create({
  div: {
    width: "100%",
    height: "100%",
    backgroundColor: "black",
    position: "absolute",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  child: {
    position: "absolute",
    width: 200,
    height: 150,
    left: "50%",
    transform: [{ translateX: "-40%" }],
    zIndex: 12,
  },
});
