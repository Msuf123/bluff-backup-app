import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { authAtom, backendUrlAtom } from "../Components/AppState/AppState";
import { useNavigation } from "@react-navigation/native";

export default function useLogoutUser(navigation) {
  const [, setAuth] = useAtom(authAtom);
  const [urls] = useAtom(backendUrlAtom);
  const nav = useNavigation();
  async function logout() {
    const url = `${urls}/auth/logOut`;

    const headers = {
      Platform: Platform.OS,
    };

    if (Platform.OS === "android" || Platform.OS === "ios") {
      const token = await SecureStore.getItemAsync("Tokenmama");
      headers["Token"] = token;
    }

    try {
      let a = await fetch(url, {
        method: "GET",
        headers,
        credentials: "include",
      });
      let resposne = await a.text();
      if (resposne === "okay") {
        // Clear token from SecureStore if on mobile
        if (Platform.OS === "android" || Platform.OS === "ios") {
          await SecureStore.deleteItemAsync("Tokenmama");
        }
        nav.navigate("home");
        // Clear auth state
        setAuth(false);
      }
    } catch (e) {
      console.log("Logout error:", e);
    }
  }

  return logout;
}
