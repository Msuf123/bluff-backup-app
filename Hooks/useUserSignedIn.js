import * as SecureStore from "expo-secure-store";

import { useEffect, useState } from "react";

import { Platform } from "react-native";
import tokenVerification from "./tokenVerification";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { authAtom, backendUrlAtom } from "../Components/AppState/AppState";
export function useUserSignedIn() {
  const [loadingState, setLoadingState] = useState(true);
  const [urls] = useAtom(backendUrlAtom);
  const [auth, setAuthState] = useAtom(authAtom);
  const [authApp, setAuthApp] = useState(false);
  useEffect(() => {
    async function checkIfTokenThereOrNot() {
      if (Platform.OS === "android" || Platform.OS === "ios") {
        try {
          const tokenPresent = SecureStore.getItem("Tokenmama");
          if (tokenPresent) {
            let userLoggedInStatus = await tokenVerification(
              urls + "/auth/verifyToken",
              Platform.OS,
              tokenPresent
            );

            setAuthState(userLoggedInStatus);
            setAuthApp(userLoggedInStatus);
            setLoadingState(false);
          } else {
            setAuthState(false);
            setLoadingState(false);
          }
        } catch (e) {
          console.log(e);
        }
      }
      if (Platform.OS === "web") {
        try {
          let userLoggedInStatus = await tokenVerification(
            urls + "/auth/verifyToken",
            Platform.OS
          );

          setAuthApp(userLoggedInStatus);
          setAuthState(userLoggedInStatus);
          setLoadingState(false);
        } catch (e) {
          setLoadingState(false);
          setAuthState(false);
        }
      }
    }
    checkIfTokenThereOrNot();
  }, []);
  return [loadingState, authApp];
}
