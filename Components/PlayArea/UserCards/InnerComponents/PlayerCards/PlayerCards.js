import { Image, StyleSheet, Text, View } from "react-native";

import { useEffect } from "react";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import {
  backendUrlAtom,
  playersGameTableInfo,
} from "@/Components/AppState/AppState";

export default function PlayerCards() {
  //   const { urls, matchDetails } = useAppState();
  const [playersGameTableInfoState] = useAtom(playersGameTableInfo);
  if (!playersGameTableInfoState) return;
  const [urls] = useAtom(backendUrlAtom);
  let playerCards = playersGameTableInfoState.cards;
  let numberOfCards = playerCards.length;
  //52=imageWidth20,width:780
  //51=imageWidth25,width:780
  //50=imageWidth25,width:770
  //49=imageWidth25,width:760
  //48=imageWidth30,width:750
  //47=imageWidth30,widht:740
  //45=imageWidth30,width:720
  function getCardDimensions(playerCards) {
    let numberOfCards = playerCards.length;

    let imageWidth, cardWidth;

    if (numberOfCards === 52) {
      imageWidth = 20;
      cardWidth = 780;
    } else if (numberOfCards === 51) {
      imageWidth = 25;
      cardWidth = 770;
    } else if (numberOfCards === 50) {
      imageWidth = 25;
      cardWidth = 760;
    } else if (numberOfCards === 49) {
      imageWidth = 25;
      cardWidth = 750;
    } else if (numberOfCards === 48) {
      imageWidth = 30;
      cardWidth = 740;
    } else if (numberOfCards === 47) {
      imageWidth = 30;
      cardWidth = 730;
    } else {
      // If cards are less than 45, reduce both imageWidth and cardWidth

      imageWidth = 30;
      if (numberOfCards < 27) {
        imageWidth = 40;
      }
      cardWidth = 770;
      for (let i = 51; i >= numberOfCards; i--) {
        cardWidth -= 15;
      }
      if (numberOfCards < 13) {
        cardWidth += 10;
      }
      if (numberOfCards < 8) {
        cardWidth += 15;
      }
      if (numberOfCards < 5) {
        cardWidth += 10;
      }
    }

    return { imageWidth, cardWidth };
  }
  let { imageWidth, cardWidth } = getCardDimensions(playerCards);

  return (
    <View style={[style.outerDiv, { width: cardWidth }]}>
      {playerCards.map((cardObj, k) => {
        return (
          <Image
            resizeMode="contain"
            style={[style.img, { left: k * 15 }, { width: imageWidth }]}
            key={k}
            source={{ uri: urls + "/image/" + cardObj.name }}
          ></Image>
        );
      })}
    </View>
  );
}
const style = StyleSheet.create({
  img: {
    width: 30,
    height: 60,
    margin: 0,
    padding: 0,
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "black",
  },
  outerDiv: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "",
    width: 720,
    height: 100,
    alignItems: "center",
  },
});
