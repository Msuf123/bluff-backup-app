import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";

export default function BackButton() {
  const nav = useNavigation();
  return (
    <View>
      <Pressable
        onPressOut={() => {
          nav.goBack();
        }}
      >
        <Image
          source={require("../../../assets/BackIconRed.png")}
          style={styles.img}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  img: {
    width: 24,
    height: 24,
    resizeMode: "contain",
    transform: [{ rotate: "180deg" }],
  },
});
