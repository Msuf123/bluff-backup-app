import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Platform, StyleSheet, Text, View } from "react-native";
import ProfileInfo from "./ProfileInfo/PorfileInfo";
import ProfileAccount from "./ProfileAccount";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
export function ProfileRight() {
  const Tab = createBottomTabNavigator();
  return (
    <View style={[style.div, Platform.OS !== "web" ? { width: "100%" } : {}]}>
      <Tab.Navigator
        initialRouteName="info"
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            display: "none",
          },
        }}
      >
        <Tab.Screen
          name="info"
          component={ProfileInfo}
          options={{ title: "Profile", headerShown: false }}
        />
        <Tab.Screen
          name="account"
          component={ProfileAccount}
          options={{ title: "Account Settings" }}
        />
      </Tab.Navigator>
    </View>
  );
}
const style = StyleSheet.create({
  div: {
    width: "60%",

    borderRadius: 20,
    overflow: "hidden",
  },
});
