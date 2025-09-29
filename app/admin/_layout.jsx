import { Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "./../../config/FirebaseConfig";
import { useRouter } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AdminLayout() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(null);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const checkAuth = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setAuthenticated(true);
        try {
          // Get role from AsyncStorage first for better performance
          let storedRole = await AsyncStorage.getItem("userRole");

          if (!storedRole) {
            // Fetch from Firestore if not found in AsyncStorage
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
              storedRole = userDoc.data().role;
              await AsyncStorage.setItem("userRole", storedRole);
            }
          }

          setUserRole(storedRole);

          if (storedRole === "student") {
            router.replace("/(tabs)");
          }
        } catch (error) {
          console.error("Error fetching user role:", error);
        }
      } else {
        setAuthenticated(false);
        router.replace("/login");
      }
    });

    return () => checkAuth(); // Cleanup subscription
  }, []);

  if (authenticated === null || userRole === null) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    ); // Prevent flickering
  }

  return (
    <Tabs
      screenOptions={{ headerShown: false, tabBarActiveTintColor: "#007fff" }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-sharp" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="addNewEvent"
        options={{
          title: "Add Event",
          tabBarIcon: ({ color }) => (
            <Ionicons name="add-sharp" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-sharp" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
