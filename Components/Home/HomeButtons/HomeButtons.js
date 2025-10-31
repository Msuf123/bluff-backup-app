import { loadingButton, themeAtom } from "@/Components/AppState/AppState";

// import { useAtom } from "jotai";
const { useAtom } = require("jotai");

import { useState } from "react";
import Spinner from "../../GobalComponent/Spinner/Spinner";
import { Pressable, Text } from "react-native";
import { Image } from "react-native";
import { View } from "react-native";

export default function HomeJoinButtons({
  onClick,
  text,
  loading,
  setLoading,
  showImage,
  authStateLoading,
}) {
  const [theme] = useAtom(themeAtom);

  return (
    <Pressable
      onPress={() => {
        setLoading(true);

        if (typeof onClick === "function") {
          setLoading(false);
          onClick();
        } else {
          setTimeout(() => {
            setLoading(false);
          }, 2000);
        }
      }}
      style={{
        backgroundColor: theme?.colors?.primary,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 5,
        minWidth: 150,
      }}
    >
      <View
        style={[
          {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            height: 20,
            width: "80%",
          },
          showImage ? {} : { justifyContent: "center" },
        ]}
      >
        {!loading ? (
          <Text
            style={{
              color: "#000",
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            {text}
          </Text>
        ) : (
          <Spinner />
        )}
        {authStateLoading ? (
          <Spinner size={20}></Spinner>
        ) : showImage ? (
          <Image
            source={require("@/assets/lock.png")}
            style={{
              width: 20,
              height: 20,
              marginLeft: 10,
              position: "relative",
              bottom: 2,
            }}
          ></Image>
        ) : null}
      </View>
    </Pressable>
  );
}
