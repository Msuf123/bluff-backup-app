import { useCallback, useEffect, useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  Text,
  View,
  Platform,
} from "react-native";
import GButton from "../../../GlobalComponent/Button/GButton";
import ProgressDot from "../../../GlobalComponent/ProgressDot/PorgressDot";
import { debounce } from "lodash";
import * as ImagePicker from "expo-image-picker";
import { readFileAsBase64, uploadChunks } from "./readFileAsBase64";
import { Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
const { useAtom } = require("jotai");
import { backendUrlAtom } from "./../../../AppState/AppState";
import SkeletonLoadingOfprofileInfoSection from "./skeletonLoading";
import { useUserSignedIn } from "../../../../Hooks/useUserSignedIn";
import getProfileInfo from "./fetchUserInfo";
import changeUserName from "./changeUserName";
export default function ProfileInfo() {
  const [userName, setUserName] = useState("");
  const [inputWidth, setInputWidth] = useState(0);
  const [disabled, setDisabled] = useState(true);
  const [stateLoading, setStateLoading] = useState("hide");
  const [backedUrl] = useAtom(backendUrlAtom);
  const [image, setImage] = useState(
    "https://res.cloudinary.com/dkoptxs2o/image/upload/v1761653016/vecteezy_blue-profile-icon_36885313_odxqtn.png"
  );
  const [originalImageUrlState, setOriginalImageUrlState] = useState(
    "https://res.cloudinary.com/dkoptxs2o/image/upload/v1761653016/vecteezy_blue-profile-icon_36885313_odxqtn.png"
  );
  const navigation = useNavigation();
  const [uploadigState, setUploadingState] = useState(0);
  const [imageOnHover, setImageOnHover] = useState(false);
  const [loading, isAuth] = useUserSignedIn();
  const nav = useNavigation();
  const [componentData, setComponentData] = useState(false);
  useEffect(() => {
    if (!loading) {
      if (!isAuth) {
        nav.navigate("login");
      }
    }
  }, [isAuth]);
  useEffect(() => {
    getProfileInfo(backedUrl + "/profile/info").then((a) => {
      if (a.hasOwnProperty("name") || a.hasOwnProperty("image")) {
        setComponentData(true);
        setImage(a["image"]);
        setOriginalImageUrlState(a["image"]);
        setUserName(a["name"]);
      }
    });
    if (Platform.OS !== "web") {
      navigation.setOptions({
        tabBarStyle: {
          display: "block",
        },
      });
    }
  }, []);
  const debouncedChangeUserName = useCallback(
    debounce(async (parameter) => {
      changeUserNameWrapper(parameter);
    }, 1000),
    []
  );
  async function changeUserNameWrapper(parameter) {
    let res = await changeUserName(backedUrl, parameter);

    if (res["success"]) setStateLoading("success");
    else {
      setStateLoading("error");
    }
    setTimeout(() => {
      setStateLoading("hide");
    }, 1000);
  }
  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);

      const base64 = await readFileAsBase64(result.assets[0].uri);

      uploadChunks(
        base64,
        result.assets[0].fileName,
        setUploadingState,
        setImage,
        originalImageUrlState,
        backedUrl
      );
    }
  };

  return !componentData ? (
    <SkeletonLoadingOfprofileInfoSection />
  ) : (
    <View
      style={[
        style.outerdiv,
        Platform.OS !== "web" ? { flexDirection: "column-reverse" } : {},
      ]}
    >
      <View
        style={[
          style.userName,
          Platform.OS !== "web"
            ? {
                marginTop: 20,
                width: "80%",
              }
            : {},
        ]}
      >
        <Text style={[style.userNameText]}>User Name:</Text>
        <View style={style.userNameEdit}>
          {/* Hidden Text to measure width */}
          <View style={style.progressBar}>
            <ProgressDot status={stateLoading} />
          </View>

          <Text
            style={[style.hiddenText]}
            onLayout={(e) => {
              const width = e.nativeEvent.layout.width;
              setInputWidth(width + 10); // Add some padding
            }}
          >
            {userName}
          </Text>
          <TextInput
            value={userName}
            onChangeText={(e) => {
              setUserName(e);
              setStateLoading("processing");

              debouncedChangeUserName(e);
            }}
            editable={disabled}
            style={[
              style.input,
              {
                width: inputWidth,
                maxWidth: 200,
                borderWidth: 0,
                backgroundColor: "transparent",
                color: "black",
                outlineStyle: "none",
              },
            ]}
          />

          <Pressable
            style={[
              style.pressButton,
              { left: inputWidth },
              inputWidth > 200 ? { left: 200 } : {},
            ]}
            onPress={() => {
              setDisabled(!disabled);
            }}
          >
            <Image
              style={style.imageIcon}
              source={require("@/assets/edit.png")}
            />
          </Pressable>
        </View>
      </View>
      <View>
        <Pressable
          onPressOut={() => {
            if (uploadigState === 0 && Platform.OS === "web") {
              pickImage();
            }
          }}
          onHoverIn={() => {
            if (Platform.OS === "web") {
              setImageOnHover(true);
            }
          }}
          onHoverOut={() => {
            if (Platform.OS === "web") {
              setImageOnHover(false);
            }
          }}
          style={{
            width: 200,
            height: 200,
            borderRadius: 100,
            overflow: "hidden",
          }}
        >
          {imageOnHover && uploadigState === 0 ? (
            <View style={style.cameraIcon}>
              <Image
                style={{ width: 30, height: 30 }}
                source={require("@/assets/camera.png")}
              ></Image>
            </View>
          ) : null}
          {uploadigState !== 0 ? (
            <View style={style.cameraIcon}>
              <Text>{uploadigState}%</Text>
            </View>
          ) : null}
          <Image
            style={{ width: 200, height: 200, borderRadius: 100 }}
            source={{
              uri: image,
            }}
          />
        </Pressable>
        {Platform.OS !== "web" ? (
          <GButton
            text={"Upload pic"}
            onClick={() => {
              if (uploadigState === 0 && Platform.OS !== "web") {
                pickImage();
              }
            }}
            setLoading={() => {}}
            loading={!(uploadigState === 0)}
          ></GButton>
        ) : null}
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  outerdiv: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",

    marginTop: 10,
  },
  userNameEdit: {
    flexDirection: "row",
    alignItems: "center",
  },
  userNameText: {
    fontSize: 18,
    marginBottom: 15,
  },
  userName: {
    display: "flex",
  },
  imageIcon: {
    width: 20,
    height: 20,
    marginLeft: 6,
  },
  hiddenText: {
    position: "absolute",
    opacity: 0,
    fontSize: 16,
    padding: 0,
  },
  input: {
    fontSize: 16,
    padding: 0,
    margin: 0,
    borderBottomWidth: 1,
    borderColor: "#ccc",
    position: "absolute",
  },
  pressButton: {
    position: "absolute",
  },
  progressBar: {
    backgroundColor: "transparent",
    position: "absolute",
    left: -20,
  },
  cameraIcon: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    zIndex: 3,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});
