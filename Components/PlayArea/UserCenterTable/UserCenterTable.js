import { centerTablePostion } from "@/Components/AppState/AppState";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { useScreenDimensions } from "../../../Hooks/useScreenDimentions";

export default function UserCenterTable({ display }) {
  const centerTable = useRef();
  const { width, height } = useScreenDimensions();
  const [_, setCenterTablePostion] = useAtom(centerTablePostion);
  useEffect(() => {
    setCenterTablePostion(centerTable.current);
  }, []);
  return (
    <View
      style={[
        style.playersDiv,
        width < 649 ? { width: 70, height: 70 } : {},
        width < 511 ? { width: 50, height: 50 } : {},
      ]}
      ref={centerTable}
    ></View>
  );
}
const style = StyleSheet.create({
  playersDiv: {
    width: 100,
    backgroundColor: "transparent",
    height: 100,
    margin: 10,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "white",
  },
});
