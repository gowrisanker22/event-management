import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { auth, db } from "../../../config/FirebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "expo-router";

export default function HomeHeader() {
  const [userName, setUserName] = useState("");
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            setUserName(userDoc.data().name || "User");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <View>
      <View style={styles.container}>
        <View>
          <Text style={styles.welcome}>Welcome,</Text>
          <Text style={styles.name}>{userName}</Text>
        </View>

        <TouchableOpacity
          style={styles.letterContainer}
          onPress={() => router.push("(tabs)/profile")}
        >
          <Text style={styles.letter}>
            {userName ? userName.charAt(0).toUpperCase() : "U"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  welcome: {
    fontSize: 20,
    fontFamily: "outfit-medium",
    color: "#007fff",
  },
  name: {
    textTransform: "capitalize",
    fontSize: 24,
    fontFamily: "outfit-bold",
  },
  letterContainer: {
    height: 40,
    width: 40,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#007fff",
  },
  letter: {
    fontSize: 24,
    fontFamily: "outfit-regular",
    color: "#ffffff",
  },
});
