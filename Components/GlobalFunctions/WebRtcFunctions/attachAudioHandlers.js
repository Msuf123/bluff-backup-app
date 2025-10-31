export function attachAudioTrackHandlers(track, pc, Toast) {
  console.log(
    `🎧 Adding local audio track: ${track.id}, state: ${track.readyState}`
  );

  track.onended = () => {
    console.warn(`🎤 Mic track ended (${track.id})`);
    Toast?.show({ type: "info", text1: "Microphone disconnected" });
    // Optionally: remove from pc
    const sender = pc.getSenders().find((s) => s.track === track);
    if (sender) {
      pc.removeTrack(sender);
      console.log("Removed track after ended:", track.id);
    }
  };

  track.onmute = () => {
    console.warn(`🔇 Mic muted: ${track.id}`);
    Toast?.show({ type: "info", text1: "Mic muted" });
  };

  track.onunmute = () => {
    console.log(`🔊 Mic unmuted: ${track.id}`);
    Toast?.show({ type: "success", text1: "Mic unmuted" });
  };

  track.onerror = (err) => {
    console.error("Audio track error:", err);
    Toast?.show({
      type: "error",
      text1: "Audio track error",
      text2: err.message,
    });
  };
}
