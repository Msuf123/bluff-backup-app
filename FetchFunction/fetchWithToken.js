import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

export default async function fetchWithToken(url, objs, otherOps) {
  try {
    let obj = { ...objs };
    if (Platform.OS !== "web") {
      const tokenPresent = SecureStore.getItem("Tokenmama");
      obj["Token"] = tokenPresent;
    }
    let response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        Platform: Platform.OS,

        ...obj,
      },
      ...otherOps,
    });
    if (!response.ok) {
      throw new Error("Newtork request not okay");
    } else {
      return response;
    }
  } catch (e) {
    return null;
  }
}
