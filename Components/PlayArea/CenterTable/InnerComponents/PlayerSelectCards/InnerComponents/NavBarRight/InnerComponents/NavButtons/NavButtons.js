import { Image, Platform, Pressable, StyleSheet, View } from "react-native";
import ButtonCustom from "../../../../../../../../GobalComponent/Button/Button";

import { useEffect, useRef, useState } from "react";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import {
  playerCardChooseOnGameTable,
  playerCardsArrayThatHeSelected,
  playersGameTableInfo,
  throwCardLabel,
  throwCardsButtonStatus,
  webScoket,
} from "@/Components/AppState/AppState";
export default function NavButtonsThrowCardPopUp() {
  const [ws] = useAtom(webScoket);
  const [throwCard, setThrowCards] = useAtom(playerCardsArrayThatHeSelected);
  const [loading, setLoading] = useAtom(throwCardsButtonStatus);
  const [cardLabel] = useAtom(throwCardLabel);
  const [cardChooseS, setCardChoose] = useAtom(playerCardChooseOnGameTable);
  const [playerTableInfo, setPlayerTabelInfo] = useAtom(playersGameTableInfo);
  const payerLableRef = useRef(playersGameTableInfo);
  const playerLabelRefOfCardsWhenItsNotSet = useRef(cardLabel);
  useEffect(() => {
    payerLableRef.current = playerTableInfo.throwAreaCards.cardLable;
  }, [playerTableInfo]);
  useEffect(() => {
    playerLabelRefOfCardsWhenItsNotSet.current = cardLabel;
  }, [cardLabel]);

  function handelThrowCards() {
    if (!loading && throwCard.length !== 0) {
      if (payerLableRef.current && payerLableRef.current !== "Of") {
        ws.send(
          JSON.stringify({
            action: "throwCards",
            cards: throwCard,
            lable: payerLableRef.current,
          })
        );
      } else {
        ws.send(
          JSON.stringify({
            action: "throwCards",
            cards: throwCard,
            lable: playerLabelRefOfCardsWhenItsNotSet.current,
          })
        );
      }
      setThrowCards([]);
      setLoading(true);
    }
  }
  return (
    <View style={style.container}>
      <Pressable
        style={style.imageContainer}
        onPress={() => {
          setCardChoose(false);
        }}
      >
        <Image
          style={style.imageStyle}
          source={require("./../../../../../../../../../assets/BackIconYellow.png")}
        ></Image>
      </Pressable>
      <ButtonCustom
        pressFun={handelThrowCards}
        divStyle={[
          style.divStyle,
          loading ? { backgroundColor: "#A5D6A7" } : {},
        ]}
        textStyle={style.textStyle}
        heading={!loading ? "Throw Cards" : "Loading..."}
      />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    marginTop: 0,
    flexDirection: "row",
    justifyContent: "flex-start", // ✅ corrected from invalid "start"
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
  },

  divStyle: {
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    elevation: 3,
    minWidth: 150,

    ...(Platform.OS !== "web" && {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
    }),
  },

  textStyle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  imageStyle: {
    width: 20,
    height: 20,
  },

  imageContainer: {
    borderColor: "#FFE221",
    borderWidth: 2,
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 5,
    paddingVertical: 8,
    marginRight: 5,
  },
});
// #FFE221
