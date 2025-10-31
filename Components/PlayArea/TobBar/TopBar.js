import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { trimName } from "./trimName";
import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { playersGameTableInfo } from "@/Components/AppState/AppState";

export default function TopBar() {
  const nav = useNavigation();
  const [scoreBoardscoreBoard, setScoreBoard] = useAtom(playersGameTableInfo);

  return (
    <View style={styles.div}>
      <Pressable
        style={styles.backButton}
        onPressOut={() => {
          nav.popTo("Home");
        }}
      >
        <Image
          source={require("../../../assets/BackIconRed.png")}
          style={styles.img}
        ></Image>
      </Pressable>
      <View style={styles.scoreBar}>
        <View style={styles.scoreBoard}>
          <Text style={[styles.text]}>
            Total cards:
            {scoreBoardscoreBoard.throwAreaCards.totalNumberOfCards || ""}
          </Text>
          <Text style={[styles.text]}>
            Latest player name:
            {trimName(
              scoreBoardscoreBoard.throwAreaCards.playerWhoThrewLatestCard || ""
            ) + "..." || ""}
          </Text>
          <Text style={[styles.text]}>
            Latest card:
            {scoreBoardscoreBoard.throwAreaCards.currentNumberOfCards || ""}
          </Text>
          <Text style={[styles.text]}>
            Card name:{scoreBoardscoreBoard.throwAreaCards.cardLable || ""}
          </Text>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  div: {
    marginTop: 4,
    marginBottom: 4,
    padding: 0,
    backgroundColor: "",
    flexDirection: "row",
    alignItems: "center",
    height: 37,
  },
  backButton: {
    backgroundColor: "black",
    height: "100%",
    width: 35,
  },
  img: {
    width: 30,
    height: 30,
    transform: [{ rotateY: "180deg" }],
  },
  scoreBar: {
    width: "100%",
    backgroundColor: "",

    height: "100%",
    alignItems: "center",
  },
  scoreBoard: {
    display: "flex",
    backgroundColor: "black",
    flexDirection: "row",
    transform: [{ translateX: -35 }],
    height: "100%",
    borderRadius: 10,
    alignItems: "center",
    paddingLeft: 10,
    paddingRight: 10,
  },
  text: {
    color: "white",
    marginLeft: 20,
    marginRight: 20,
    fontSize: 15,
  },
});
