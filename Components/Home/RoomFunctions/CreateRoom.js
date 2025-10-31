import Toast from "react-native-toast-message";
let webSocket = null;
export default function createRoom(nav, setLoading) {
  setLoading(false);
  nav.navigate("Lobby");
}
