import { Dimensions, Platform, StyleSheet, Text, View } from "react-native";
import ListPlayer from "./InnerComponents/ListPlayer";
import ButtonCustom from "@/Components/GobalComponent/Button/Button";
import { useNavigation } from "@react-navigation/native";

export default function ScoreBoard() {
  const nav = useNavigation();
  function navi() {
    nav.pop(2);
  }
  return (
    <View style={style.div}>
      <Text style={style.heading}>Winner</Text>
      <ListPlayer />
      <ButtonCustom
        heading={"Okay"}
        divStyle={style.buttonDiv}
        pressFun={navi}
        textStyle={style.buttonText}
      />
    </View>
  );
}

const { width, height } = Dimensions.get("window");

const style = StyleSheet.create({
  div: {
    backgroundColor: "white",
    width: "85%",
    position: "absolute",
    top: height / 2 - (height * 0.75) / 2,
    left: width / 2 - (width * 0.85) / 2,
    height: "75%",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    justifyContent: "flex-start",
    zIndex: 3,
    elevation: 6, // Android

    ...(Platform.OS !== "web" && {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
    }),
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 18,
    color: "#333",
    letterSpacing: 1,
  },

  buttonDiv: {
    backgroundColor: "#4CAF50",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 36,
    marginTop: 24,
    alignItems: "center",
    elevation: 3,

    ...(Platform.OS !== "web" && {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    }),
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
});
