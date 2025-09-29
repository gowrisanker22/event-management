import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";
import { LinearGradient } from "expo-linear-gradient";

export default function CardItem({ event }) {
  const router = useRouter();
  return (
    <View>
      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "admin-details",
            params: event,
          })
        }
      >
        <View style={styles.rowArrange}>
          <Image source={{ uri: event?.image }} style={styles.image} />

          <View style={styles.textContainer}>
            <Text style={styles.title}>{event?.festName}</Text>

            <View style={[styles.rowArrange, { gap: 6 }]}>
              <Ionicons name="calendar-sharp" style={styles.icon} />
              <Text style={styles.text}>{event?.startDate}</Text>
              <Entypo name="dot-single" size={24} color="#007fff" />
              <Text style={styles.text}>{event?.startTime}</Text>
            </View>

            <View style={[styles.rowArrange, { gap: 6 }]}>
              <Ionicons name="book-sharp" style={styles.icon} />
              <Text style={styles.text}>{event?.eventMode}</Text>
            </View>

            <LinearGradient
              colors={["#007fff", "#a7d3ff"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.amountCard}
            >
              <Text style={[styles.text, { color: "#fff" }]}>
                {Number(event?.amount) > 0 ? `Rs. ${event?.amount}` : "Free"}
              </Text>
            </LinearGradient>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 120,
    height: 120,
    borderRadius: 6,
  },
  textContainer: {
    padding: 10,
  },
  title: {
    fontSize: 20,
    fontFamily: "outfit-bold",
  },
  catContainer: {
    flexWrap: "wrap",
  },
  category: {
    marginTop: -4,
    fontSize: 12,
    fontFamily: "outfit-regular",
    color: "#007fff",
    marginBottom: 4,
  },
  rowArrange: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  icon: {
    fontSize: 18,
    color: "#007fff",
    marginRight: 6,
  },
  text: {
    fontSize: 13,
    fontFamily: "outfit-regular",
  },
  amountCard: {
    marginTop: 14,
    width: 170,
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#d3d3d3",
    backgroundColor: "#007fff",
  },
});
