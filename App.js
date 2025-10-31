// App.tsx

import * as Battery from "expo-battery";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import { Provider, useAtom } from "jotai";
const { Provider, useAtom } = require("jotai");
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { authAtom, themeAtom } from "./Components/AppState/AppState";
import Login from "./Components/Login/Login";
import { lightTheme, powerSavingTheme } from "./Theme/theme";
import { useEffect, useState } from "react";
import Home from "./Components/Home/Home";
import HeaderRight from "./Components/Home/HeaderRight/HeaderRight";
import Lobby from "./Components/Lobby/Lobby";
import RightHeaderBarLobbyArea from "./Components/Lobby/ChildComponents/RightHeaderBar/RightHeaderBar";
import PlayArea from "./Components/PlayArea/PlayArea";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { useUserSignedIn } from "./Hooks/useUserSignedIn";
import SignIn from "./Components/Sign-In/Sign-In";
import Porfile from "./Components/Profile/ProfileRight/ProfileAccount";
import BackButton from "./Components/GobalComponent/BackButton/BackButton";
import OtpScreen from "./Components/Sign-In/CodeVerification/Otp";
import { S } from "@expo/html-elements";
import PassInputFields from "./Components/Sign-In/PasswordSetUp/ChildComponent/PassInputFields";
import { Platform, StatusBar } from "react-native";
import * as Linking from "expo-linking";
import { Text } from "react-native";
import ProfilePage from "./Components/Profile/ProfilieStack";
// Stack navigator
const Stack = createNativeStackNavigator();
function AppStack() {
  return (
    <Stack.Navigator initialRouteName="home">
      <Stack.Screen
        name="home"
        component={Home}
        options={{
          headerShown: false,
          unmountOnBlur: true,
        }}
      />
      <Stack.Screen
        name="profile"
        component={ProfilePage}
        options={{ headerShown: false }}
      ></Stack.Screen>
      <Stack.Screen
        name="Lobby"
        component={Lobby}
        options={{
          headerShown: true,
          headerRight: () => <RightHeaderBarLobbyArea />,
        }}
      />
      <Stack.Screen
        name="PlayTabel"
        component={PlayArea}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="login"
        component={Login}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="signIn"
        component={SignIn}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="Otp"
        component={OtpScreen}
        options={{ headerShown: true }}
      />
      <Stack.Screen
        name="passSet"
        component={PassInputFields}
        options={{ headerShown: true }}
      />
    </Stack.Navigator>
  );
}

function MainApp() {
  const linking = {
    prefixes: "bluffZone",
  };

  return (
    <NavigationContainer linking={linking}>
      <AppStack />
    </NavigationContainer>
  );
}

export default function App() {
  if (Platform.OS === "android" || Platform.OS === "ios") {
    const { registerGlobals } = require("react-native-webrtc");
    registerGlobals();
  }
  return (
    <SafeAreaProvider>
      <StatusBar
        hidden={true}
        barStyle="dark-content"
        backgroundColor="#ffffff"
      />
      <SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
        <MainApp />
        <Toast />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
