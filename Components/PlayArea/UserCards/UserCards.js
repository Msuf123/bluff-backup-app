import {
  Animated,
  Button,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ClikOptions from "./InnerComponents/ClickOptions/ClickOptionsCards";
import UserName from "./InnerComponents/UserName/UserName";
import { useEffect, useRef } from "react";
import PlayerCards from "./InnerComponents/PlayerCards/PlayerCards";
import ThrowShowOptions from "./InnerComponents/ThrowShowOptions/ThrowShow";
import { useRoute } from "@react-navigation/native";
const { useAtom } = require("jotai");

import {
  playerCardChooseOnGameTable,
  playersGameTableInfo,
  userCardPostion,
} from "@/Components/AppState/AppState";
import { updateUserCardPosition } from "../../AppState/AppState";
import { useScreenDimensions } from "../../../Hooks/useScreenDimentions";

export default function UserCards({
  toShow,
  mainPlayer,
  rotateValue,
  rotate,
  cardDetails,
  currentPlayer,
  yourName,
}) {
  const [yourTurn] = useAtom(playerCardChooseOnGameTable);
  const [detiasl] = useAtom(playersGameTableInfo);
  const [_, setUserCardPostion] = useAtom(updateUserCardPosition);
  const userCardRef = useRef();
  const { width, height } = useScreenDimensions();

  function autoValueSteForAnimation() {
    setUserCardPostion(userCardRef.current);
  }
  let details = null;

  if (detiasl) {
    details = detiasl;
  } else {
    details = { opponentCards: 26, opponentName: "no@gm.co" };
  }
  useEffect(() => {
    if (!mainPlayer && toShow && currentPlayer === cardDetails.opponentName) {
      autoValueSteForAnimation();
    }
  }, [cardDetails, currentPlayer]);
  const fadeAnimation = useRef(new Animated.Value(1)).current;
  const sizeAnimation = useRef(new Animated.Value(1)).current;
  const route = useRoute();
  let isHome = route.path !== "/play";
  useEffect(() => {
    let animation = Animated.loop(
      Animated.parallel([
        Animated.timing(fadeAnimation, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(sizeAnimation, {
            toValue: 1.5,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(sizeAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ]),
      ])
    );
    animation.start();
    return () => {
      // animation.stop()
    };
  }, []);

  return (
    <View
      style={[
        style.playersDiv,
        toShow ? {} : { backgroundColor: "transparent" },
        mainPlayer ? { width: 90, height: 90 } : {},
        rotateValue === 90 || rotateValue === -90
          ? {
              width: 70,
              height: 70,
              flexDirection: "row",

              margin: 15,
            }
          : { height: 70, margin: 0 },
        width > 1358 ? { margin: 40 } : {},
        width < 1117 ? { margin: 10 } : {},
        width < 491 ? { margin: 0 } : {},
        rotateValue === 90 ? { flexDirection: "row-reverse" } : {},
      ]}
    >
      {/**The first condtion we trey is weather to show the cards or not so we uses twoShow for that */}
      {toShow ? (
        <>
          {/**Here we have determined how many cads we need to show based on two show bool value which is bieng sent is centertAble.js and passed as prop */}
          {/**WAE only want to show cadrs when we are the main plyer other wise show a card back side */}
          {mainPlayer ? (
            <PlayerCards></PlayerCards>
          ) : (
            <Image
              source={require("../../../assets/A.png")}
              ref={userCardRef}
              resizeMode="contain"
              style={[
                style.cards,
                rotate ? { transform: [{ rotate: rotateValue + "deg" }] } : {},
                mainPlayer ? { width: 90, height: 90 } : {},
                width > 1358 ? { width: 120, height: 120 } : {},
                width < 491 ? { width: 50, height: 50 } : {},
              ]}
            ></Image>
          )}
          {/**WE only want to show click option when we are not the mainPLayer i.e the click option are mic so only other players mic should be visible and the player exists so we used to show we don't want to show 3 mic in a 2 player game */}
          {!mainPlayer && toShow && !isHome ? (
            <ClikOptions
              topValue={rotateValue === 90 || rotateValue === -90}
              rotateValue={rotateValue}
            ></ClikOptions>
          ) : null}
          {/**Same mic logic for username */}
          {!mainPlayer && toShow && !isHome ? (
            <UserName
              userName={cardDetails}
              userNameBottom={rotateValue === 90 || rotateValue === -90}
            ></UserName>
          ) : null}
          {/**Same for the notifying who is the current player here my we add onle mroe coiontion we use currentPlayer===cardDetails.opponentName to
           * determine wather the player is current or not if we are the current player then notify the user who is the curretn by diplaying this Animate.view  */}
          {!mainPlayer &&
          toShow &&
          currentPlayer === cardDetails.opponentName &&
          !isHome ? (
            <Animated.View
              style={[
                style.arrow,
                rotateValue === 90 || rotateValue === -90
                  ? {
                      transform: [{ scale: sizeAnimation }, { rotate: "0deg" }],
                    }
                  : {
                      transform: [
                        { scale: sizeAnimation },
                        { rotate: "-90deg" },
                      ],
                      top: "50%",
                      left: "-5",
                    },
              ]}
            ></Animated.View>
          ) : null}
          {/**IF we are current player the show the thorwOptions */}
        </>
      ) : null}
      {mainPlayer && details.yourName == details.currentPlayer ? (
        <ThrowShowOptions></ThrowShowOptions>
      ) : null}
    </View>
  );
}
const style = StyleSheet.create({
  outerDiv: {
    flexDirection: "row",
    marginBottom: 100,
  },
  cards: {
    height: 65,
    width: 65,
  },
  playersDiv: {
    width: 70,
    backgroundColor: "transparent",
    overflow: "visible",
    margin: 0,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    height: "100%",
  },
  text: {
    color: "white",
  },
  arrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderTopColor: "green", // Triangle color
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    position: "absolute",
    top: -4,
  },
});
