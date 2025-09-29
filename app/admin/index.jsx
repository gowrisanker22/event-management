// index.js
import {
  StyleSheet,
  View,
  FlatList,
  ScrollView,
  RefreshControl,
} from "react-native";
import React, { useState } from "react";
import Header from "../../components/admin/home/Header";
import Slider from "../../components/admin/home/Slider";
import AddedEvent from "../../components/admin/home/AddedEvent";

export default function Index() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // Perform any necessary data fetching or state updates
    setRefreshing(false);
  };

  const data = [
    { key: "header", component: <Header /> },
    { key: "slider", component: <Slider /> },
    { key: "addedEvent", component: <AddedEvent /> },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>{item.component}</View>
  );

  return (
    <ScrollView
      style={styles.scrollContainer}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        contentContainerStyle={styles.container}
        scrollEnabled={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  container: {
    padding: 15,
  },
  itemContainer: {
    marginBottom: 30,
  },
});
