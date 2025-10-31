import { View } from "react-native";
import PassInputFields from "./ChildComponent/PassInputFields";
import CommonSignInButton from "../CommonComponents/CommonSignInButton";

import { useState } from "react";

export default function PassSets() {
  return (
    <View>
      <PassInputFields></PassInputFields>
    </View>
  );
}
