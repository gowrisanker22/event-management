import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { auth, db } from "./../../../config/FirebaseConfig";
import { doc, getDoc } from "firebase/firestore";

export default function ProfileTop() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (user) {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            setUserName(userDoc.data().name);
            setUserEmail(userDoc.data().email);
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.rowArrange}>
        <View style={styles.letterCard}>
          <Text style={styles.firstLetter}>
            {userName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View>
          <Text style={styles.name}>{userName}</Text>
          <Text style={styles.email}>{userEmail}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  letterCard: {
    height: 80,
    width: 80,
    borderRadius: 40,
    backgroundColor: "#007bff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  firstLetter: {
    fontSize: 50,
    fontFamily: "outfit-regular",
    color: "#ffffff",
  },
  rowArrange: {
    marginTop: 40,
    flexDirection: "row",
    alignItems: "center",
    gap: 30,
    marginBottom: 50,
  },
  name: {
    fontSize: 24,
    fontFamily: "outfit-bold",
  },
  email: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    color: "#666",
  },
});
