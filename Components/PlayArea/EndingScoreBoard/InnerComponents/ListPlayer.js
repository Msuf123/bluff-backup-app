import { scorePlayer } from "@/Components/AppState/AppState";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import {
  FlatList,
  ScrollView,
  Text,
  View,
  StyleSheet,
  Platform,
} from "react-native";

export default function ListPlayer() {
  const [randomPlayers] = useAtom(scorePlayer);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {randomPlayers.map((item, index) => (
        <View style={styles.playerRow} key={index}>
          <View style={styles.indexCircle}>
            <Text style={styles.indexText}>{index + 1}</Text>
          </View>
          <Text style={styles.playerName}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingVertical: 0,
    alignItems: "center",
    width: "100%",
  },
  playerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 2,
    marginVertical: 6,
    borderRadius: 10,
    width: "90%",
    elevation: 2, // Safe on all platforms

    ...(Platform.OS !== "web" && {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    }),
  },
  indexCircle: {
    width: 22,
    height: 22,
    borderRadius: 16,
    backgroundColor: "#4CAF50",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  indexText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  playerName: {
    fontSize: 18,
    color: "#333",
    fontWeight: "600",
  },
});
