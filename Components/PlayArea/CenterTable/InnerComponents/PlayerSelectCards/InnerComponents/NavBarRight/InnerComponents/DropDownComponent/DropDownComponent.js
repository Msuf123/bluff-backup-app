import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function DropDownSelector({
  text,
  options,
  heightOfDropDown,
  zIndex,
  onChangeFunction,
}) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const data = options;

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{text}</Text>
      <View style={styles.dropDownContainer}>
        <TouchableOpacity
          style={styles.dropdownButton}
          onPress={toggleDropdown}
        >
          <Text style={styles.dropdownButtonText}>
            {selectedCategory || "Select a category"}
          </Text>
        </TouchableOpacity>

        {isDropdownOpen && (
          <FlatList
            data={data}
            keyExtractor={(item) => item}
            style={[
              styles.dropdownList,
              heightOfDropDown
                ? { height: heightOfDropDown, bottom: 10 }
                : null,
              zIndex ? { zIndex: zIndex } : null,
            ]}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.dropdownItem}
                onPress={() => {
                  onChangeFunction(item);
                  setSelectedCategory(item);
                  setIsDropdownOpen(false);
                }}
              >
                <Text style={styles.dropdownItemText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
    padding: 0,
    backgroundColor: "black",
    width: "100%",
    position: "relative",
    marginTop: 0,
  },
  label: {
    fontSize: 15,
    marginBottom: 10,
    fontWeight: "600",
    color: "white",
    textAlign: "center",
  },
  dropDownContainer: {
    position: "relative",
    width: "100%",
    justifyContent: "center",
    alignItems: "start",
  },
  dropdownButton: {
    width: "90%",
    height: 50,
    backgroundColor: "#222", // Darker background for contrast
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#444",
    padding: 0, // Subtle border
  },
  dropdownButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#EEE", // Light text for readability
  },
  dropdownList: {
    width: "90%",
    backgroundColor: "#333", // Darker background for the list
    borderRadius: 8,
    marginTop: 0,
    maxHeight: 200,
    position: "absolute",
    top: 0,
    zIndex: 10,
    left: 10,
    // Ensure it's above other elements
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#444", // Darker border
  },
  dropdownItemText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#EEE", // Light text for readability
  },
});
