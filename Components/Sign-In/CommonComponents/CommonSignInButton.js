import { Platform, Pressable, StyleSheet, Text } from "react-native";
import fetchReq from "../../../FetchFunction/FetchFunction/NetWorkRequest";
import emailChecker from "../CustomFunctions/EmailChecker";
import { useEffect, useState } from "react";

import { useNavigation } from "@react-navigation/native";
import Toast from "react-native-toast-message";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { authAtom, backendUrlAtom } from "@/Components/AppState/AppState";
export default function CommonSignInButton({
  emailId,
  pathToNav,
  url,
  otp,
  password,
  inputWidth,
  options,
}) {
  //update the code o include the  urls, singUpEmail, userAuth
  const [loadingState, setLoadingState] = useState(false);
  // const { urls, singUpEmail, userAuth } = useAppState();
  const [urls] = useAtom(backendUrlAtom);
  const [_, setAtuhState] = useAtom(authAtom);
  const nav = useNavigation();

  function pressButton() {
    if (emailId !== "" && emailChecker(emailId)) {
      setLoadingState(true);
      let data = {};
      data.emailId = emailId;
      if (otp) {
        data.otp = otp;
      }
      if (password) {
        data.password = password;
      }

      fetchReq(urls, url, data).then((a) => {
        setLoadingState(false);
        console.log("Respose is", a, url);
        if (a === "userThere") {
          Toast.show({
            type: "info",
            text1: "User already exists",
            text2: "Try loggin in",
          });
          return;
        }

        if (a === "invalidOtp") {
          setLoadingState(false);
          Toast.show({
            type: "error",
            text1: "The opt is invaild",
            text2: "Try again",
          });
        }
        if (a === "okay") {
          setLoadingState(false);
          if (pathToNav === "Lobby") {
            setAtuhState(true);
            nav.navigate(pathToNav);
          } else {
            if (options) {
              nav.navigate(pathToNav, options);
            } else {
              nav.navigate(pathToNav);
            }
          }
        } else if (a === "notOkay") {
          Toast.show({
            type: "error",
            text1: "Something went Wrong",
            text2: "Try again later",
          });
        } else if (a === "noUser" || a === "userDoesNotExist") {
          Toast.show({
            type: "error",
            text1: "User does not exists",
            text2: "Create account",
          });
        } else if (a === "noPass") {
          Toast.show({
            type: "info",
            text1: "Password Incorrect",
            text2: "Reset you password",
          });
        }
        setLoadingState(false);
      });
    }
  }
  return (
    <Pressable
      style={[
        style.button,
        { width: inputWidth ? inputWidth : "80%" },
        Platform.OS === "web" ? { minWidth: 150, maxWidth: "40%" } : {},
      ]}
      onPressOut={pressButton}
    >
      {loadingState ? <Text>Loaidng</Text> : <Text>Next</Text>}
    </Pressable>
  );
}
const style = StyleSheet.create({
  button: {
    width: "100%",
    backgroundColor: "#3b82f6",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
    marginTop: 15,
  },
});
