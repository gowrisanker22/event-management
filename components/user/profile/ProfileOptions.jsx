import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "./../../../config/FirebaseConfig";

export default function ProfileOptions() {
  const Menu = [
    {
      id: 1,
      name: "personal Info",
      icon: "person",
      path: "event-details/PersonalDetails",
    },
    { id: 2, name: "Favourites", icon: "heart", path: "(tabs)/like" },
    { id: 4, name: "Logout", icon: "log-out", path: "login" },
  ];

  const router = useRouter();

  const onPressMenu = async (menu) => {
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
    <View>
      <FlatList
        data={Menu}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onPressMenu(item)}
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
    gap: 20,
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
