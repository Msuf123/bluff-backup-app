if (Platform.OS === "web") {
  console.log("here");
  const yourEmail = data.data.yourEmail;
  const otherPlayers = data.data.players.filter((p) => p.email !== yourEmail);
  otherPlayers.forEach(({ email }) => {
    const pc = new RTCPeerConnection(ices);

    pc.onconnectionstatechange = () => {
      console.log("Connection state:", pc.connectionState);

      switch (pc.connectionState) {
        case "new":
          console.log("New connection created.");
          break;
        case "connecting":
          console.log("Attempting to establish a connection...");
          break;
        case "connected":
          console.log("✅ Connection established successfully!");
          break;
        case "disconnected":
          console.warn("⚠️ Connection temporarily lost.");
          break;
        case "failed":
          console.error("❌ Connection failed!");
          // You can trigger a reconnection or show a toast
          handlePeerConnectionError(pc);
          break;
        case "closed":
          console.log("🔒 Connection closed.");
          break;
      }
    };

    pc.onicecandidate = (event) => {
      //when ever we get ice candidate form our service like google or twiilo we send to our signalling server
      try {
        if (event.candidate) {
          webSocket.send(
            JSON.stringify({
              action: "ice-candidate",
              from: yourEmail,
              to: email,
              candidate: event.candidate,
              roomNumber: data.data.room,
            })
          );
        }
      } catch (e) {
        console.log(e);
        Toast.show({
          type: "error",
          text1: "Error establishing voice communication",
        });
      }
    };
    pc.oniceconnectionstatechange = () => {
      if (pc.iceConnectionState === "failed") {
        Toast.show({
          type: "error",
          text1: "Error establishing voice communication",
        });
      }
      if (pc.iceConnectionState === "connected") {
        console.log("✅ Peer connection established.");
      }
      if (pc.iceConnectionState === "closed") {
        console.log("the peero has left the voice chat", email);
      }
    };

    if (micStream && micStream.getTracks().length > 0) {
      micStream.getAudioTracks().forEach((track) => {
        attachAudioTrackHandlers(track, pc, Toast);
        pc.addTrack(track, micStream);
      });
    } else {
      console.warn(
        "🎤 No microphone stream available yet — continuing without audio."
      );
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
} else {
  const { RTCPeerConnection, mediaDevices } = require("react-native-webrtc");

  const yourEmail = data.data.yourEmail;
  const otherPlayers = data.data.players.filter((p) => p.email !== yourEmail);

  otherPlayers.forEach(async ({ email }) => {
    const pc = new RTCPeerConnection(ices);
    pc.onconnectionstatechange = () => {
      console.log("Connection state:", pc.connectionState);

      switch (pc.connectionState) {
        case "new":
          console.log("New connection created.");
          break;
        case "connecting":
          console.log("Attempting to establish a connection...");
          break;
        case "connected":
          console.log("✅ Connection established successfully!");
          break;
        case "disconnected":
          console.warn("⚠️ Connection temporarily lost.");
          break;
        case "failed":
          console.error("❌ Connection failed!");
          // You can trigger a reconnection or show a toast
          handlePeerConnectionError(pc);
          break;
        case "closed":
          console.log("🔒 Connection closed.");
          break;
      }
    };

    if (micStream) {
      console.log("Audio tracks are", micStream.getTracks());
      micStream.getTracks().forEach((track) => pc.addTrack(track, micStream));
    }
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        try {
          webSocket.send(
            JSON.stringify({
              action: "ice-candidate",
              from: yourEmail,
              to: email,
              candidate: event.candidate,
              roomNumber: data.data.room,
            })
          );
        } catch (e) {
          console.log(e);
          Toast.show({
            type: "error",
            text1: "Error establishing voice communication",
          });
        }
      }
    };

    pc.oniceconnectionstatechange = () => {
      if (pc.iceConnectionState === "failed") {
        Toast.show({
          type: "error",
          text1: "Error establishing voice communication",
        });
      }
      if (pc.iceConnectionState === "connected") {
        console.log("✅ Peer connection established.");
      }
    };

    micStream.getAudioTracks().forEach((track) => {
      track.onended = () => {
        handleMicTrackEnded(); // Define this function
      };
      track.onmute = () => {};
      track.onunmute = () => {};
    });

    pc.createOffer()
      .then((offer) => {
        return pc.setLocalDescription(offer).then(() => {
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
      })
      .catch((e) => {
        console.error("Offer creation failed:", e);
      });

    pc.ontrack = async (event) => {
      const remoteStream = event.streams[0];
    };

    setPeerConnectionState((ori) => ({ ...ori, [email]: pc }));
  });
}
