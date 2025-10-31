export function renegotiateMicTrack(
  micStream,
  peerConnectionDbs,
  yourEmail,
  webSocket,
  roomNumber
) {
  if (!micStream) {
    console.warn("⚠️ No mic stream available to renegotiate.");
    return;
  }

  const audioTracks = micStream.getAudioTracks();
  if (audioTracks.length === 0) {
    console.warn("⚠️ Mic stream has no audio tracks to add.");
    return;
  }

  Object.entries(peerConnectionDbs).forEach(async ([email, pc]) => {
    try {
      // 1️⃣ Add mic track if not already added
      const senderAlreadyAdded = pc
        .getSenders()
        .some((sender) => sender.track && sender.track.kind === "audio");

      if (!senderAlreadyAdded) {
        micStream.getTracks().forEach((track) => {
          pc.addTrack(track, micStream);
        });
        console.log(`🎙️ Added mic track to ${email}`);
      }

      // 2️⃣ Create new offer for renegotiation
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      // 3️⃣ Send offer to that peer
      webSocket.send(
        JSON.stringify({
          action: "renegotiate-offer",
          from: yourEmail,
          to: email,
          offer,
          roomNumber,
        })
      );

      console.log(`📤 Sent renegotiation offer to ${email}`);
    } catch (err) {
      console.error(`❌ Renegotiation failed for ${email}:`, err);
    }
  });
}
