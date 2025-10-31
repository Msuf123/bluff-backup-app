import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
export default async function fetchReq(parentUrl, url, data) {
  return fetch(parentUrl + url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Platform: Platform.OS },
    credentials: "include",
    body: JSON.stringify(data),
  })
    .then((a) => {
      if (Platform.OS === "android" || Platform.OS === "macos") {
        if (a.status == 203) {
          let token = a.headers.get("Token");

          if (token) {
            SecureStore.setItem("Tokenmama", token);
          }
        }
      }
      return a.text();
    })
    .catch((a) => {
      return false;
    });
}
