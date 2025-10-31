import { FlatList, StyleSheet } from "react-native";

import { Image } from "react-native";
import SelectCardToThrow from "./InnerComponents/ImageSelectCards/ImageSelectCardToThrow";
import formatArrayForDisplay from "./CustomFunctions/formatCardArray";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import {
  backendUrlAtom,
  playersGameTableInfo,
} from "@/Components/AppState/AppState";

export default function CardsSelect() {
  const [urls] = useAtom(backendUrlAtom);
  const [cards, setCards] = useAtom(playersGameTableInfo);
  const formattedData = formatArrayForDisplay(cards.cards);

  return (
    <FlatList
      style={style.div}
      data={formattedData}
      renderItem={(item) => (
        <SelectCardToThrow
          key={item.index}
          data={item.item}
          urls={urls}
        ></SelectCardToThrow>
      )}
    ></FlatList>
  );
}
const style = StyleSheet.create({
  div: {
    flex: 1,
    width: "60%",
    height: "100%",
    borderColor: "transparent",
    borderWidth: 2,
    paddingTop: 10,
    borderRadius: 10,
  },
  img: {
    width: 70,
    height: 70,
    marginBottom: 10,
  },
});
