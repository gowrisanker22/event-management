import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function EventListItem({ event }) {
  const router = useRouter();
  return (
    <View style={styles.conatiner}>
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: "event-details",
            params: event,
          })
        }
      >
        <View style={styles.rowArrange}>
          <Image source={{ uri: event?.image }} style={styles.image} />
          <View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{event?.festName}</Text>

              <View style={[styles.rowArrange, { gap: 10 }]}>
                <Ionicons name="calendar-sharp" style={styles.icon} />
                <Text style={styles.text}>{event?.startDate}</Text>
                <Text style={styles.text}>@</Text>
                <Text style={styles.text}>{event?.startTime}</Text>
              </View>

              <View style={[styles.rowArrange, { gap: 10 }]}>
                <Ionicons name="book-sharp" style={styles.icon} />
                <Text style={styles.text}>{event?.eventMode}</Text>
              </View>

              <View style={styles.amountCard}>
                <Text style={[styles.text, { color: "#fff" }]}>
                  {Number(event?.amount) > 0 ? `Rs. ${event?.amount}` : "Free"}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  conatiner: {
    padding: 20,
  },
  card: {
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderColor: "#d3d3d3",
  },
  image: {
    width: 140,
    height: 140,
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
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 25,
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
    width: 200,
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#d3d3d3",
    backgroundColor: "#007fff",
  },
});
