import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function PopUpCounter() {
  const nav = useNavigation();
  //   const { matchCounter } = useAppState();
  useEffect(() => {
    nav.setOptions({ headerShown: false });
    if (matchCounter.value.counter == 0) {
      nav.navigate("Room");
    }
  }, [matchCounter]);
  return (
    <View style={style.div}>
      <Text style={style.text}>
        Match Start in {matchCounter.value.counter} ...
      </Text>
    </View>
  );
}
const style = StyleSheet.create({
  div: {
    position: "absolute",
    top: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(39, 39, 39, 0.86)",
    zIndex: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 25,
  },
});
