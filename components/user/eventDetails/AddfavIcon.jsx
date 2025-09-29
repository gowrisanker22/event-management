import { StyleSheet, TouchableOpacity, View } from "react-native";
import React, { useEffect, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import Shared from "./../../../Shared/Shared";
import { auth } from "../../../config/FirebaseConfig";

export default function AddfavIcon({ event }) {
  const [favList, setFavList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFav();
  }, []);

  const getFav = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) return;

    const result = await Shared.getFavList();
    if (result) {
      setFavList(result.favourites || []);
    }
    setLoading(false);
  };

  const handleFavToggle = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) return;

    const isFav = favList.includes(event.id);
    let updatedFavList;

    if (isFav) {
      await Shared.removeFromFav(event.id);
      updatedFavList = favList.filter((item) => item !== event.id);
    } else {
      await Shared.addToFav(event.id);
      updatedFavList = [...favList, event.id];
    }

    setFavList(updatedFavList);
  };

  if (loading) return null; // Prevents flickering before data loads

  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={handleFavToggle}>
        <Ionicons
          name={favList.includes(event.id) ? "heart" : "heart-outline"}
          style={styles.icon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 5,
    borderRadius: 8,
    borderColor: "#d3d3d3",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 34,
    color: "#007fff",
  },
});
