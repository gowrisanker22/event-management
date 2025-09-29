import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import React, { useEffect, useState, useCallback } from "react";
import Category from "./Category";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../../../config/FirebaseConfig";
import EventListItem from "./EventListItem";
import Sliders from "./Sliders";

export default function CategoryGroup({ triggerUpdate }) {
  const [eventList, setEventList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const unsubscribe = fetchEventList(category);
    return () => unsubscribe && unsubscribe();
  }, [category, triggerUpdate]);

  const fetchEventList = useCallback((selectedCategory) => {
    setLoading(true);
    setEventList([]);

    let q =
      selectedCategory === "All"
        ? collection(db, "events")
        : query(
            collection(db, "events"),
            where("selectedCategories", "array-contains", selectedCategory)
          );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const events = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setEventList(events);
      setLoading(false);
      setRefreshing(false);
    });

    return unsubscribe;
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchEventList(category);
  };

  return (
    <View style={styles.container}>
      <Category category={(value) => setCategory(value)} />
      <Sliders />

      {loading && eventList.length === 0 && (
        <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
      )}

      <FlatList
        data={eventList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <EventListItem event={item} />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          !loading && <Text style={styles.emptyText}>No events found.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 10,
  },
  loader: {
    marginVertical: 20,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "gray",
  },
});
