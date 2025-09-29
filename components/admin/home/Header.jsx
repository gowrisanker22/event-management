import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import { auth, db } from "./../../../config/FirebaseConfig";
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
    <View style={styles.container}>
      <View>
        <Text style={styles.welcome}>Welcome,</Text>
        <Text style={styles.name}>{userName}</Text>
      </View>

      <TouchableOpacity
        style={styles.letterContainer}
        onPress={() => router.push("/admin/profile")}
      >
        <Text style={styles.letter}>
          {userName ? userName.charAt(0).toUpperCase() : "U"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  welcome: {
    marginTop: 10,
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
    height: 45,
    width: 45,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#007fff",
  },
  letter: {
    fontSize: 24,
    fontFamily: "outfit-medium",
    color: "#ffffff",
  },
});
