import { loadingButton, themeAtom } from "@/Components/AppState/AppState";

// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import { useAudioPlayer } from "expo-audio";
import { useState } from "react";
import Spinner from "../../GobalComponent/Spinner/Spinner";
import { Pressable, Text } from "react-native";

const audioSource = require("@/assets/Sounds/button.mp3");
export default function GButton({ onClick, text, loading, setLoading }) {
  const [theme] = useAtom(themeAtom);
  const player = useAudioPlayer(audioSource);

  return (
    <Pressable
      onPress={() => {
        setLoading(true);
        player.seekTo(0);
        player.play();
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
        minWidth: 100,
      }}
    >
      {!loading ? (
        <Text style={{ color: "#000", fontWeight: "bold", fontSize: 16 }}>
          {text}
        </Text>
      ) : (
        <Spinner />
      )}
    </Pressable>
  );
}
