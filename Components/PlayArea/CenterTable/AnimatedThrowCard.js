import React, { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet } from "react-native";
import { displayAnimation } from "../../AppState/AppState";
import { useScreenDimensions } from "../../../Hooks/useScreenDimentions";
const { useAtom } = require("jotai");
export default function AnimatedThrowCard({ fromPos, toPos, onAnimationEnd }) {
  const translateX = useRef(new Animated.Value(fromPos.x)).current;
  const translateY = useRef(new Animated.Value(fromPos.y)).current;
  const [displayCardThrowAnimation, setDisplayCardAnimaiton] =
    useAtom(displayAnimation);
  const { width, height } = useScreenDimensions();
  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: toPos.x,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: toPos.y,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setDisplayCardAnimaiton(false);
      onAnimationEnd?.();
    });
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,

        {
          transform: [{ translateX }, { translateY }],
        },
      ]}
    >
      <Image
        source={require("@/assets/A.png")} // Your card image
        style={[
          styles.cardImage,
          width > 1358 ? { width: 120, height: 120 } : {},
          width < 491 ? { width: 50, height: 50 } : {},
        ]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    width: 60,
    height: 90,
    zIndex: 9,
    top: 0,
    left: 0,
  },
  cardImage: {
    width: 90,
    height: 90,
    resizeMode: "contain",
    backgroundColor: "transparent",
  },
});
