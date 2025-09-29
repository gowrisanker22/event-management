import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { useEffect, useState } from "react";
import { auth, db } from "../config/FirebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { getDoc, doc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, ActivityIndicator, StatusBar } from "react-native";

export default function RootLayout() {
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useFonts({
    "outfit-medium": require("../assets/fonts/Outfit-Medium.ttf"),
    "outfit-regular": require("../assets/fonts/Outfit-Regular.ttf"),
    "outfit-bold": require("../assets/fonts/Outfit-Bold.ttf"),
    "outfit-black": require("../assets/fonts/Outfit-Black.ttf"),
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        let role = await AsyncStorage.getItem("userRole");
        if (!role) {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            role = userDoc.data().role;
            await AsyncStorage.setItem("userRole", role);
          }
        }
        setUserRole(role);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#007fff" />
      </View>
    );
  }

  return (
    <>
      <StatusBar barStyle="dark" backgroundColor="#000" />
      <Stack screenOptions={{ headerShown: false }}>
        {userRole === "student" ? (
          <Stack.Screen name="(tabs)" />
        ) : userRole === "organizer" ? (
          <Stack.Screen name="admin" />
        ) : (
          <Stack.Screen name="login/login" />
        )}
      </Stack>
    </>
  );
}
