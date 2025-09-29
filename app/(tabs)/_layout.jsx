import { Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { Tabs } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "./../../config/FirebaseConfig";
import { useRouter } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TabLayout() {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(null);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const checkAuth = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setAuthenticated(true);
        try {
          // Check role from AsyncStorage first for better performance
          let storedRole = await AsyncStorage.getItem("userRole");
          if (!storedRole) {
            // Fetch role from Firestore if not in AsyncStorage
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
              storedRole = userDoc.data().role;
              await AsyncStorage.setItem("userRole", storedRole);
            }
          }

          setUserRole(storedRole);

          if (storedRole === "organizer") {
            router.replace("/admin");
          }
        } catch (error) {
          console.error("Error fetching user role:", error);
        }
      } else {
        setAuthenticated(false);
        router.replace("/login");
      }
    });

    return () => checkAuth();
  }, []);

  if (authenticated === null || userRole === null) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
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
        name="like"
        options={{
          title: "Favourite",
          tabBarIcon: ({ color }) => (
            <Ionicons name="heart-sharp" size={24} color={color} />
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
