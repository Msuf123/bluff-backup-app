import { View, Text, StyleSheet } from "react-native";
import TextInputOtp from "./ChildComponents/TextInputOtp";
import CommonSignInButton from "../CommonComponents/CommonSignInButton";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { authStateEmail } from "@/Components/AppState/AppState";
import { useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function OtpScreen() {
  const [otps, setOtp] = useState("XXXX");
  const [email] = useAtom(authStateEmail);
  const url = useRoute();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>OTP sent to {email}</Text>
      <TextInputOtp otp={otps} setOtp={setOtp} />
      <CommonSignInButton
        emailId={email}
        otp={otps}
        pathToNav={"passSet"}
        url={"/auth/otp"}
        options={
          url.params
            ? url.params.type === "reset"
              ? { type: "reset" }
              : null
            : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
});
