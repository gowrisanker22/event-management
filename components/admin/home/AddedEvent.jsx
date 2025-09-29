import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "expo-router";
import { getDocs, query, collection, where } from "firebase/firestore";
import { db, auth } from "../../../config/FirebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import CardItem from "./CardItem";

export default function AddedEvent() {
  const navigation = useNavigation();
  const [userPost, setUserPost] = useState([]);
  const [loader, setLoader] = useState(true);
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    navigation.setOptions({
      headerTitle: "Your Events",
    });

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserEmail(user.email);
        getUserPost(user.email);
      } else {
        setUserEmail(null);
        setUserPost([]);
        setLoader(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const getUserPost = async (email) => {
    if (!email) return;

    setLoader(true);

    try {
      const q = query(
        collection(db, "events"),
        where("userEmail", "==", email)
      );
      const querySnapshot = await getDocs(q);

      const posts = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setUserPost(posts);
    } catch (error) {
      console.error("Error fetching user posts:", error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.subHeading}>Your Events</Text>

      {loader ? (
        <ActivityIndicator size="large" color="#007fff" />
      ) : (
        <FlatList
          data={userPost}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <CardItem event={item} />
            </View>
          )}
        />
      )}

      {!loader && userPost.length === 0 && (
        <Text style={styles.noPostText}>No posts found</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  subHeading: {
    fontSize: 24,
    fontFamily: "outfit-bold",
  },
  card: {
    marginLeft: 10,
    alignItems: "center",
    width: "95%",
    marginTop: 25,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  noPostText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    fontFamily: "outfit-medium",
  },
});
