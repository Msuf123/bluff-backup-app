import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { authAtom, backendUrlAtom } from "../Components/AppState/AppState";

export default function useDeleteUser() {
  const [, setAuth] = useAtom(authAtom);
  const [urls] = useAtom(backendUrlAtom);

  async function deleteUser() {
    const url = `${urls}/auth/deleteAccount`;
    const headers = {
      Platform: Platform.OS,
    };

    try {
      if (Platform.OS === "android" || Platform.OS === "ios") {
        const token = await SecureStore.getItemAsync("Tokenmama");
        if (token) {
          headers["Token"] = token;
        }
      }

      const response = await fetch(url, {
        method: "DELETE",
        headers,
        credentials: "include",
      });

      if (!response.ok) {
        console.log("Failed to delete user:", response.status);
        return false;
      }

      // Clear token & auth state
      if (Platform.OS === "android" || Platform.OS === "ios") {
        await SecureStore.deleteItemAsync("Tokenmama");
      }

      setAuth(false);
      return true;
    } catch (error) {
      console.error("Delete user error:", error);
      return false;
    }
  }

  return deleteUser;
}
