import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
export default function getIces(url, iceConfig) {
  let token = null;
  if (Platform.OS !== "web") {
    token = SecureStore.getItem("Tokenmama");
  }
  fetch(url + "/getices?platform=" + Platform.OS + "&token=" + token, {
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  })
    .then(async (res) => {
      const a = await res.json();
      console.log(a);
      iceConfig((org) => ({ iceServers: [a] }));
    })
    .catch((e) => {
      console.log("Error getting ices");
    });
}
