import { Platform } from "react-native";
import onConnectionStateChange from "./helperLoggerCallbacks/onConnectionState";
import onIceCandidate from "./helperLoggerCallbacks/onIceCandidate";
import onIceStateChange from "./helperLoggerCallbacks/onIceStateChange";
import onTrack from "./helperLoggerCallbacks/onTrack";

export default function makeOffer(
  data,
  ices,
  micMediaStreamState,
  setPeerConnectionState,
  Toast,
  webSocket,
  setMicLoading,
  remoteAudio
) {
  const yourEmail = data.data.yourEmail;
  const otherPlayers = data.data.players.filter((p) => p.email !== yourEmail);

  otherPlayers.forEach(async ({ email }) => {
    const pc = new RTCPeerConnection(ices);
    pc.onconnectionstatechange = onConnectionStateChange(pc);
    let audioElement = remoteAudio;

    pc.ontrack = (event) => {
      onTrack(event, audioElement);
    };
    pc.onicecandidate = (event) =>
      onIceCandidate(event, webSocket, yourEmail, email, data);

    pc.oniceconnectionstatechange = onIceStateChange(pc);
    const audioTrack = micMediaStreamState.getAudioTracks()[0];
    if (audioTrack && audioTrack.readyState === "live") {
      audioTrack.enabled = true;

      pc.addTrack(audioTrack, micMediaStreamState);
    } else {
      console.error("❌ Audio track not live, cannot add to PC");
    }

    pc.createOffer().then((offer) => {
      pc.setLocalDescription(offer);

      webSocket.send(
        JSON.stringify({
          action: "offer",
          from: yourEmail,
          to: email,
          offer,
          roomNumber: data.data.room,
        })
      );
    });
    setPeerConnectionState((ori) => ({ ...ori, [email]: pc }));
  });
}
