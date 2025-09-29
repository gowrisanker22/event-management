import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "../../../config/FirebaseConfig"; // Ensure correct path to FirebaseConfig

export default function ProfileOptions() {
  const Menu = [
    {
      id: 1,
      name: "Personal Details",
      icon: "person",
      path: "event-details/PersonalDetails",
    },
    {
      id: 2,
      name: "Add new Event",
      icon: "add",
      path: "addNewEvent",
    },
    {
      id: 3,
      name: "Event List",
      icon: "save",
      path: "admin",
    },
    {
      id: 4,
      name: "Logout",
      icon: "exit",
      path: "login",
    },
  ];

  const router = useRouter();

  const onPressmenu = async (menu) => {
    if (menu.name === "Logout") {
      try {
        await signOut(auth);
        router.push("/login");
      } catch (error) {
        console.error("Error signing out:", error);
      }
      return;
    }
    router.push(menu?.path);
  };

  return (
    <View style={{ marginTop: 60, padding: 10 }}>
      <FlatList
        data={Menu}
        renderItem={({ item }) => (
          <TouchableOpacity
            key={item?.id}
            onPress={() => onPressmenu(item)}
            style={styles.card}
          >
            <View style={styles.rowArrange}>
              <Ionicons name={item?.icon} style={styles.icon} />
              <Text style={styles.option}>{item?.name}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 10,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    shadowColor: "#ccc",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  rowArrange: {
    flexDirection: "row",
    alignItems: "center",
    gap: 25,
  },
  icon: {
    fontSize: 22,
    color: "#007fff",
  },
  option: {
    fontSize: 18,
    color: "#000",
    fontFamily: "outfit-medium",
  },
});
