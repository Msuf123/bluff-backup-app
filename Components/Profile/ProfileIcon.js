import { useNavigation } from "@react-navigation/native";
import { Image, Pressable, View } from "react-native";
import { useUserSignedIn } from "../../Hooks/useUserSignedIn";

export default function PorfileIcon() {
  const nav = useNavigation();
  const [loadingState, authApp] = useUserSignedIn();
  return (
    <Pressable
      style={{
        backgroundColor: "white",
        padding: 10,
        width: 60,
        zIndex: 13,
        marginTop: 0,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 7,
        top: 10,
        left: "100%",

        transform: [{ translateX: "-120%" }],
      }}
      onPressOut={() => {
        if (authApp) {
          nav.navigate("profile");
        } else {
          console.log("Auth app is", authApp);
          nav.navigate("login");
        }
      }}
    >
      <Image
        source={require("@/assets/user.png")}
        style={{ width: 30, height: 30 }}
        resizeMode="contain"
      ></Image>
    </Pressable>
  );
}
