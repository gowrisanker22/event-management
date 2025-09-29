import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

export default function index() {
  const router = useRouter();
  return (
    <View>
      <View style={styles.topContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={require("./../../assets/images/collegigologo.png")}
            style={styles.image}
          />
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.welcome}>Welcome</Text>
        <Text style={styles.content}>
          Your event journey begins now. Welcome to CollegiGo!
        </Text>
        <TouchableOpacity
          onPress={() => router.push("login/signup")}
          style={styles.buttoncontainer}
        >
          <Text style={styles.buttontext}>Tap to continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topContainer: {
    height: 500,
    backgroundColor: "#007fff",
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    height: 130,
    width: 130,
    backgroundColor: "#fff",
    borderRadius: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    height: 90,
    width: 90,
  },
  textContainer: {
    alignItems: "center",
  },
  welcome: {
    marginTop: 40,
    fontSize: 24,
    fontFamily: "outfit-bold",
  },
  content: {
    marginTop: 10,
    fontSize: 20,
    textAlign: "center",
    fontFamily: "outfit-regular",
    marginHorizontal: 40,
  },
  buttoncontainer: {
    marginTop: 180,
    backgroundColor: "#007fff",
    padding: 14,
    paddingHorizontal: 60,
    borderRadius: 10,
  },
  buttontext: {
    fontSize: 18,
    fontFamily: "outfit-medium",
    color: "#fff",
  },
});
