import { playerCardsArrayThatHeSelected } from "@/Components/AppState/AppState";
const { useAtom } = require("jotai");
import { useState, useRef, useEffect } from "react";
import {
  Image,
  View,
  PanResponder,
  StyleSheet,
  Platform, // 👈 Import Platform
  Pressable,
} from "react-native";

export default function ImageCardWithState({ url, index, cardName }) {
  const [clicked, setClicked] = useState(false);
  const [userSelectedCards, setUserSelectedCards] = useAtom(
    playerCardsArrayThatHeSelected
  );
  let dyValue = 0;
  const pan = useRef(false);
  let fiveHundredMiliSecondTimesItRan = 0;

  function handleSelect() {
    if (!clicked) {
      setUserSelectedCards((prev) => {
        const cardExists = prev.some(
          (item) => JSON.stringify(item) === JSON.stringify(cardName)
        );
        if (cardExists) return prev;
        return [...prev, cardName];
      });
    } else {
      setUserSelectedCards((prev) =>
        prev.filter((item) => JSON.stringify(item) !== JSON.stringify(cardName))
      );
    }

    setClicked((org) => !org);
  }

  function trackTheUserMovement() {
    const id = setInterval(() => {
      let dy = dyValue;

      if (fiveHundredMiliSecondTimesItRan > 2) {
        clearInterval(id);
        setTimeout(() => {
          fiveHundredMiliSecondTimesItRan = 0;
        }, 1000);
      } else if (fiveHundredMiliSecondTimesItRan === 2) {
        if (dy < 3 && dy > -3) {
          handleSelect(); // Use shared handler
        }
      }
      fiveHundredMiliSecondTimesItRan += 1;
    }, 150);
  }

  const pans = PanResponder.create({
    onPanResponderReject: () => {},
    onPanResponderTerminate: () => {},
    onPanResponderRelease: () => {},
    onMoveShouldSetPanResponder: (e, gestureState) => {
      const { dx, dy } = gestureState;
      trackTheUserMovement();
      dyValue = dy;
      return pan.current;
    },
    onPanResponderMove: (e, gestureState) => {},
  });

  return (
    <View
      style={[style.div, clicked ? style.clicked : {}]}
      {...pans.panHandlers}
      {...(Platform.OS === "web" ? { onClick: handleSelect } : {})} // 👈 Handle web click
    >
      <Image style={style.img} resizeMode="contain" source={{ uri: url }} />
    </View>
  );
}

const style = StyleSheet.create({
  div: {
    width: 80,
    height: 85,
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 5,
    paddingBottom: 5,
    borderRadius: 5,
  },
  img: {
    width: 70,
    height: 70,
  },
  clicked: {
    borderColor: "green",
    borderWidth: 1,
  },
});
