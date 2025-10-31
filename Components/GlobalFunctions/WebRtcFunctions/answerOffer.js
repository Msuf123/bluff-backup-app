import { Platform } from "react-native";
import onConnectionStateChange from "./helperLoggerCallbacks/onConnectionState";
import onTrack from "./helperLoggerCallbacks/onTrack";
import onIceStateChange from "./helperLoggerCallbacks/onIceStateChange";
import onIceCandidate from "./helperLoggerCallbacks/onIceCandidate";

export default async function answerOffer(
  ices,
  data,
  store,
  micStream,
  webScoket,
  setPeerConnectionState,
  playerGameArea,
  remoteAudio,
  setMicLoadingState
) {
  const pc = new RTCPeerConnection(ices);
  pc.onconnectionstatechange = onConnectionStateChange(pc);
  let audioElement = remoteAudio;

  pc.ontrack = (event) => {
    onTrack(event, audioElement);
  };
  pc.onicecandidate = (event) => {
    onIceCandidate(
      event,
      webScoket,
      store.get(playerGameArea).yourEmail,
      data.from,
      { data: { room: store.get(playerGameArea).room } }
    );
  };
  pc.oniceconnectionstatechange = onIceStateChange(pc);

  pc.setRemoteDescription(new RTCSessionDescription(data.offer));
  const audioTrack = micStream.getAudioTracks()[0];

  if (audioTrack) {
    pc.addTrack(audioTrack, micStream);
  } else {
    console.log("NO mci was found in ", store.get(playerGameArea).yourEmail);
  }

  pc.createAnswer().then((answer) => {
    pc.setLocalDescription(answer);

    webScoket.send(
      JSON.stringify({
        action: "answer",
        from: store.get(playerGameArea).yourEmail,
        to: data.from,
        answer,
        roomNumber: store.get(playerGameArea).room,
      })
    );
  });

  setPeerConnectionState((ori) => ({ ...ori, [data.from]: pc }));
}
