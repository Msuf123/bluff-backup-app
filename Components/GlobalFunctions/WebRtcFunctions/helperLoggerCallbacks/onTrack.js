import { Platform } from "react-native";

export default function onTrack(event, audioElement) {
  console.log("🎧 Remote track received:", event);

  const remoteStream = event.streams[0];

  if (Platform.OS === "web") {
    // --- 🕸️ WEB ---
    if (audioElement) {
      // If you already passed an <audio> element
      audioElement.srcObject = remoteStream;
    } else {
      // Otherwise create one dynamically
      const newAudio = document.createElement("audio");
      newAudio.srcObject = remoteStream;
      newAudio.autoplay = true;
      newAudio.playsInline = true;
      document.body.appendChild(newAudio);
    }
  } else {
    // --- 📱 REACT NATIVE (Android / iOS) ---
    // react-native-webrtc supports streams directly
    // You can store this stream in state and render it in <RTCView>

    // Example: you can use a setter or state hook from your parent
    // setRemoteStream(remoteStream);

    if (audioElement && audioElement.current) {
      // If you’re passing a ref to an <RTCView> or similar
    } else {
      console.warn("No audioElement ref provided for native platform");
    }
  }
}
