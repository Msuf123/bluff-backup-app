import { Image, Pressable, StyleSheet, View } from "react-native";
import Spinner from "../../../GobalComponent/Spinner/Spinner";
import {
  backendUrlAtom,
  iceConfig,
  micLoading,
  micMediaStream,
  micState,
  micStateGlobalPermission,
  numberOfTimeGolobalPermissionClicked,
  peerConnectionDbs,
} from "../../../AppState/AppState";
import MicPermission from "../../../GlobalFunctions/MicPermission";
import { AudioModule } from "expo-audio";
import { useEffect } from "react";
const { useAtom } = require("jotai");
export default function MicOption() {
  const [micStates, setMicState] = useAtom(micState);
  const [micLoadings, setMicLoading] = useAtom(micLoading);
  const [ices, setIces] = useAtom(iceConfig);
  const [urls] = useAtom(backendUrlAtom);
  const [micStream, setMicStreamState] = useAtom(micMediaStream);

  const [micMediaGlobalState, setMidiaGlobalState] = useAtom(
    micStateGlobalPermission
  );
  const [peerConnectionDbsState] = useAtom(peerConnectionDbs);
  const [
    numberOfTimeGolobalPermissionClickedState,
    setNumberOfTimeGolobalPermissionClicked,
  ] = useAtom(numberOfTimeGolobalPermissionClicked);
  useEffect(() => {
    if (micMediaGlobalState) {
      setMicState(true);
    } else {
      setMicState(false);
    }
  }, [micMediaGlobalState]);
  return (
    <View style={{ display: "flex", flexDirection: "row", marginLeft: 5 }}>
      {micLoadings ? (
        <Spinner size={20}></Spinner>
      ) : (
        <Pressable
          onPress={() => {
            // setMicLoading(true);
            setNumberOfTimeGolobalPermissionClicked((org) => ++org);
            MicPermission(
              micMediaGlobalState,
              setMidiaGlobalState,
              numberOfTimeGolobalPermissionClickedState,
              setNumberOfTimeGolobalPermissionClicked,
              micStates,
              setMicState,
              setMicStreamState,
              peerConnectionDbsState
            );
          }}
        >
          {micStates ? (
            <Image
              source={require("@/assets/mic.png")}
              style={style.image}
            ></Image>
          ) : (
            <Image
              source={require("@/assets/mute.png")}
              style={style.image}
            ></Image>
          )}
        </Pressable>
      )}
    </View>
  );
}
const style = StyleSheet.create({
  image: {
    width: 20,
    height: 20,
    margin: 5,
  },
});
