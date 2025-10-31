import React, { useActionState, useEffect, useRef, useState } from "react";
import { Image, StatusBar, StyleSheet, Text, View } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";

import UserCards from "../UserCards/UserCards";
import UserCenterTable from "../UserCenterTable/UserCenterTable";
import PlayerSelectCardsPopUp from "./InnerComponents/PlayerSelectCards/PlayerCardSelectPopUp";
import * as ScreenOrientation from "expo-screen-orientation";
// import { useAtom } from "jotai";
const { useAtom } = require("jotai");
import {
  playerCardChooseOnGameTable,
  playersGameTableInfo,
} from "@/Components/AppState/AppState";
import { useRoute } from "@react-navigation/native";
export default function CenterTable({ dummyUsers, scaledImageSize }) {
  const [cardChooseS, setCardChoose] = useAtom(playerCardChooseOnGameTable);
  const route = useRoute();
  const [valueOfContexts] = useAtom(playersGameTableInfo);
  // const videoSource = background;
  const TableRef = useRef();
  let numberOfPlayer = null;
  let valueOfContext = null;
  if (valueOfContexts) {
    numberOfPlayer = valueOfContexts.opponentDetails.length + 1;
  }

  if (dummyUsers) {
    valueOfContext = dummyUsers;
    numberOfPlayer = dummyUsers.opponentDetails.length + 1;
  }

  let layerOne = [];
  let layerTwo = [];
  let layerThree = [];

  switch (numberOfPlayer) {
    case 2:
      {
        /**Form backend will get soemthing like this opponentDetails:  [{"opponentCards": 26, "opponentName": "my@gm.co"}] 
            now we asre pushing this obj to layers and accessign these using [0,or any other index] */
      }
      layerOne.push(valueOfContext.opponentDetails[0]);
      layerThree.push(0);
      break;
    case 3:
      layerOne.push(valueOfContext.opponentDetails[0]);
      layerTwo.push(valueOfContext.opponentDetails[1]);
      layerThree.push(0);
      break;
    case 4:
      layerOne.push(valueOfContext.opponentDetails[0]);
      layerTwo.push(valueOfContext.opponentDetails[1]);
      layerTwo.push(valueOfContext.opponentDetails[2]);
      layerThree.push(0);
      break;
    case 5:
      layerOne.push(valueOfContext.opponentDetails[0]);
      layerTwo.push(valueOfContext.opponentDetails[1]);
      layerTwo.push(valueOfContext.opponentDetails[2]);
      layerThree.push(0);
      layerOne.push(valueOfContext.opponentDetails[3]);
      break;
    case 6:
      layerOne.push(valueOfContext.opponentDetails[0]);
      layerTwo.push(valueOfContext.opponentDetails[1]);
      layerTwo.push(valueOfContext.opponentDetails[2]);
      layerOne.push(valueOfContext.opponentDetails[3]);
      layerOne.push(valueOfContext.opponentDetails[4]);
      layerThree.push(0);
      break;
  }

  return (
    <View style={[style.div, { height: scaledImageSize.height }]}>
      <StatusBar hidden={false}></StatusBar>

      <View
        style={[
          style.layers,
          { width: scaledImageSize.width },
          numberOfPlayer < 5
            ? {}
            : {
                alignItems: "flex-start",
                justifyContent: "space-around",
                flexDirection: "row",
              },
        ]}
      >
        {layerOne.map((i, k) => (
          <UserCards
            toShow={true}
            rotate={true}
            cardDetails={i}
            rotateValue={180}
            key={`${i.opponentName}-${valueOfContext.currentPlayer}`}
            currentPlayer={valueOfContext.currentPlayer}
          ></UserCards>
        ))}
      </View>
      <View
        style={[
          style.layers,
          style.middleLayer,
          { width: scaledImageSize.width },
        ]}
      >
        <UserCards
          toShow={layerTwo.length >= 1}
          cardDetails={layerTwo[0]}
          rotate={true}
          rotateValue={90}
          currentPlayer={valueOfContext.currentPlayer}
        ></UserCards>
        <UserCenterTable></UserCenterTable>
        <UserCards
          toShow={layerTwo.length >= 2}
          rotate={true}
          cardDetails={layerTwo[1]}
          rotateValue={-90}
          currentPlayer={valueOfContext.currentPlayer}
        ></UserCards>
      </View>
      <View
        style={[
          style.layers,
          { width: scaledImageSize.width },
          numberOfPlayer.length < 5
            ? {}
            : {
                alignItems: "center",
                justifyContent: "space-around",
                flexDirection: "row",
              },
        ]}
      >
        {route.path === "/play" ? (
          layerThree.map((i, k) => (
            <UserCards
              toShow={true}
              mainPlayer={true}
              key={k}
              currentPlayer={valueOfContext.currentPlayer}
              yourName={valueOfContext.yourName}
            ></UserCards>
          ))
        ) : (
          <View style={[style.layers, { marginBottom: 40 }]}>
            <UserCards
              toShow={true}
              rotate={true}
              cardDetails={{ opponentCards: 26, opponentName: "no@gm.co" }}
              rotateValue={180}
              key={"df"}
              currentPlayer={valueOfContext.currentPlayer}
            ></UserCards>
          </View>
        )}
      </View>
      {cardChooseS ? <PlayerSelectCardsPopUp></PlayerSelectCardsPopUp> : null}
    </View>
  );
}
const style = StyleSheet.create({
  div: {
    backgroundColor: "transparent",

    marginBottom: 10,
    marginLeft: 5,
    marginRight: 5,
    borderRadius: 50,
    alignItems: "center",
    overflow: "hidden",
    justifyContent: "space-between",
    position: "relative",
  },
  vid: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  playersDiv: {
    width: 100,
    backgroundColor: "transparent",
    height: 100,
    margin: 10,
  },
  texts: {
    backgroundColor: "white",
    width: 400,
    display: "flex",
  },
  heightPlayers: {
    backgroundColor: "transparent",
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  layers: {
    width: 100,
    backgroundColor: "transparent",
    height: "22%",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
    padding: 0,
    overflow: "visible",
  },
  middleLayer: {
    height: "40%",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "transparent",
    flexDirection: "row",
  },
  layer3: {
    backgroundColor: "yellow",
    margin: 0,
  },
});
