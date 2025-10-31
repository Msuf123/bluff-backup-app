import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Profile from "./ProfileRight/ProfileAccount";
import { Platform, StyleSheet, Text } from "react-native";
import PorfileLeftBar from "./ProfileLeftBar/ProfileLeftBarOptions";
import { View } from "react-native";
import { ProfileRight } from "./ProfileRight/ProfileRight";
import { useScreenDimensions } from "../../Hooks/useScreenDimentions";
import { useUserSignedIn } from "../../Hooks/useUserSignedIn";
// example nested screen

export default function ProfilePage() {
  const { width } = useScreenDimensions();

  return (
    <View style={style.div}>
      <View style={style.textDiv}>
        <Text style={style.text}>Profile</Text>
      </View>
      <View
        style={[
          style.main,
          Platform.OS !== "web" ? { width: "95%", margin: 5 } : {},
        ]}
      >
        {Platform.OS === "web" && width > 408 ? (
          <PorfileLeftBar></PorfileLeftBar>
        ) : null}
        <ProfileRight></ProfileRight>
      </View>
    </View>
  );
}
const style = StyleSheet.create({
  div: {
    flex: 1,
    backgroundColor: "rgba(233, 233, 233, 0.9)",
  },
  textDiv: {
    paddingTop: 10,
    paddingLeft: 10,
    paddingBottom: 20,
  },
  text: {
    color: "rgba(70, 212, 255, 1)",
    fontSize: 40,
    fontWeight: 600,
  },
  main: {
    width: "80%",
    flexDirection: "row",
    padding: 10,
    height: "80%",
    justifyContent: "space-between",
    backgroundColor: "transparent",
  },
});
