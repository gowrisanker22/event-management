import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { auth, db } from "./../../config/FirebaseConfig";
import { doc, getDoc } from "firebase/firestore";

export default function ProfileTop() {
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (user) {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            setUserName(userDoc.data().name);
            setUserEmail(userDoc.data().email);
            setUserRole(userDoc.data().role);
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
      <Text style={styles.subheading}>Personal Details</Text>

      <View style={styles.rowArrange}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.details}>{userName}</Text>
      </View>
      <View style={styles.bottomLine}></View>

      <View style={styles.rowArrange}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.details}>{userEmail}</Text>
      </View>
      <View style={styles.bottomLine}></View>

      <View style={styles.rowArrange}>
        <Text style={styles.label}>Role</Text>
        <Text style={styles.details}>{userRole}</Text>
      </View>
      <View style={styles.bottomLine}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  subheading: {
    marginTop: 10,
    fontSize: 24,
    fontFamily: "outfit-medium",
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontFamily: "outfit-regular",
  },
  details: {
    fontSize: 18,
    fontFamily: "outfit-medium",
    textTransform: "capitalize",
  },
  rowArrange: {
    marginTop: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bottomLine: {
    borderBottomWidth: 1,
    borderColor: "#d3d3d3",
    marginTop: 10,
  },
});
