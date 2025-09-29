import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db, auth } from "../../config/FirebaseConfig";
import Shared from "../../Shared/Shared";
import EventListItem from "../../components/user/home/EventListItem";

export default function Like() {
  const [favId, setFavId] = useState([]);
  const [favEventList, setFavEventList] = useState([]);
  const [loader, setLoader] = useState(false);
  const user = auth.currentUser;

  useEffect(() => {
    if (user) {
      getFavEventIds();
    }
  }, [user]);

  useEffect(() => {
    if (favId.length > 0) {
      getFavEventList();
    } else {
      setFavEventList([]);
    }
  }, [favId]);

  const getFavEventIds = async () => {
    if (!user) return;
    setLoader(true);
    try {
      const result = await Shared.getFavList(user.uid);
      setFavId(result?.favourites || []);
    } catch (error) {
      console.error("Error fetching favorite event IDs:", error);
    } finally {
      setLoader(false);
    }
  };

  const getFavEventList = async () => {
    if (favId.length === 0) return;
    setLoader(true);
    try {
      const q = query(collection(db, "events"), where("id", "in", favId));
      const querySnapshot = await getDocs(q);
      const eventArray = querySnapshot.docs.map((doc) => doc.data());
      setFavEventList(eventArray);
    } catch (error) {
      console.error("Error fetching favorite events:", error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favourites</Text>

      {loader && favEventList.length === 0 ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <FlatList
          data={favEventList}
          onRefresh={getFavEventIds}
          showsVerticalScrollIndicator={false}
          refreshing={loader}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <EventListItem event={item} />}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No favorites yet.</Text>
          }
          contentContainerStyle={{ flexGrow: 1 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
  title: {
    padding: 10,
    marginTop: 10,
    fontSize: 28,
    fontFamily: "outfit-black",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "gray",
  },
});
