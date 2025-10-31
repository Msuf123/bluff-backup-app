import { StyleSheet, Text, View } from "react-native";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { playerGameArea } from "@/Components/AppState/AppState";

export default function RoomInfo() {
  const [roomDetails] = useAtom(playerGameArea);
  return (
    <View style={style.div}>
      <Text style={style.text}>
        Room number: {roomDetails ? roomDetails.room : null}
      </Text>
    </View>
  );
}
const style = StyleSheet.create({
  div: {
    backgroundColor: "white",
    width: "90%",
    margin: "auto",
    height: 50,
    justifyContent: "center",
    marginTop: 20,
    borderRadius: 5,
    boxShadow: "0 0 13 1 rgba(49, 49, 49, 0.1)",
  },
  text: {
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 10,
  },
});
