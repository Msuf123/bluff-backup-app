import { StyleSheet, View } from "react-native";

export default function SkeletonLoadingOfprofileInfoSection() {
  return (
    <View style={style.outerdiv}>
      {/* Skeleton for username and input */}
      <View style={style.userName}>
        <View style={style.skeletonText} />
        <View style={style.userNameEdit}>
          <View style={[style.skeletonInput, { width: 120 }]} />
          <View style={style.skeletonIcon} />
        </View>
      </View>

      {/* Skeleton for image */}
      <View>
        <View style={style.skeletonImageWrapper}>
          <View style={style.skeletonImage} />
        </View>
      </View>
    </View>
  );
}
const style = StyleSheet.create({
  skeletonText: {
    width: 100,
    height: 20,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginBottom: 10,
  },

  skeletonInput: {
    height: 20,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
  },

  skeletonIcon: {
    width: 20,
    height: 20,
    backgroundColor: "#e0e0e0",
    borderRadius: 10,
    marginLeft: 10,
  },

  skeletonImageWrapper: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  skeletonImage: {
    width: 200,
    height: 200,
    backgroundColor: "#e0e0e0",
    borderRadius: 100,
  },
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
