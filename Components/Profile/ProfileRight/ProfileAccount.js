import { Platform, StyleSheet, Text, View } from "react-native";
import ButtonCustom from "../../GobalComponent/Button/Button";
import { useNavigation } from "@react-navigation/native";
import useLogoutUser from "@/Hooks/useUserLogOut";
import useDeleteUser from "@/Hooks/useUserDelete";
import { useEffect } from "react";

export default function ProfileAccount() {
  const navigation = useNavigation();
  const logout = useLogoutUser(navigation);
  const deleted = useDeleteUser();
  const styles = StyleSheet.create({
    container: {
      padding: 20,

      flex: 1,
    },
    heading: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 20,
      color: "rgba(70, 212, 255, 1)",
    },
  });
  useEffect(() => {
    if (Platform.OS !== "web") {
      navigation.setOptions({
        tabBarStyle: {
          display: "block",
        },
      });
    }
  }, []);
  return (
    <View style={styles.container}>
      <ButtonCustom
        heading={"Reset Password"}
        divStyle={[
          style.buttonDiv,
          { backgroundColor: "rgba(70, 212, 255, 1)" },
        ]}
        textStyle={[style.buttonText, { color: "black" }]}
        pressFun={logout}
      />
      <ButtonCustom
        heading={"Log out"}
        divStyle={[
          style.buttonDiv,
          { backgroundColor: "rgba(143, 34, 34, 1)" },
        ]}
        textStyle={style.buttonText}
        pressFun={logout}
      />

      <ButtonCustom
        heading={"Delete account"}
        divStyle={style.buttonDiv}
        textStyle={style.buttonText}
        pressFun={deleted}
      />
    </View>
  );
}

const style = StyleSheet.create({
  buttonDiv: {
    backgroundColor: "red",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 36,
    marginTop: 24,
    alignItems: "center",
    elevation: 3, // Android shadow (safe on all platforms)

    ...(Platform.OS !== "web" && {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.12,
      shadowRadius: 6,
    }),
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
    letterSpacing: 1,
  },
});
