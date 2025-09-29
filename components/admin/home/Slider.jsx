import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";

export default function Slider() {
  return (
    <View>
      <LinearGradient
        colors={["#1E3C72", "#007fff", "#4C669F"]}
        start={[0, 0]}
        end={[1, 1]}
        style={{
          justifyContent: "center",
          alignItems: "center",
          height: 135,
          borderRadius: 25,
          paddingHorizontal: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 5,
          elevation: 6,
        }}
      >
        <Text style={styles.slideText}>Stay organized, stay ahead!</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  slideText: {
    fontSize: 24,
    fontFamily: "outfit-bold",
    color: "#fff",
  },
});
