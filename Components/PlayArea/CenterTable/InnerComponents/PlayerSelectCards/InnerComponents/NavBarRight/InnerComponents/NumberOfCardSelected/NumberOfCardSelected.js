import { playerCardsArrayThatHeSelected } from "@/Components/AppState/AppState";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { View, Text, StyleSheet } from "react-native";

export default function NumberOfSelectedCards() {
  const [numberOfSelectedCards] = useAtom(playerCardsArrayThatHeSelected);
  return (
    <View style={style.div}>
      <Text style={style.text}>
        Selected Cards:
        {numberOfSelectedCards ? numberOfSelectedCards.length : null}
      </Text>
    </View>
  );
}
const style = StyleSheet.create({
  div: {},
  text: {
    fontSize: 18,
    textAlign: "center",
    color: "white",
  },
});
