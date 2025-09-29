import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

export default function addNewEvent() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Event</Text>
      <Text style={styles.content}>
        Great things never come from comfort zones. Embrace the challenge!
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("addNewEvent")}
      >
        <Text style={styles.buttontext}>Add New</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  heading: {
    fontSize: 24,
    fontFamily: "outfit-bold",
  },
  content: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    textAlign: "center",
    marginTop: 10,
    marginHorizontal: 40,
  },
  button: {
    marginTop: 30,
    padding: 16,
    backgroundColor: "#007fff",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    paddingHorizontal: 40,
  },
  buttontext: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    color: "#fff",
  },
});
