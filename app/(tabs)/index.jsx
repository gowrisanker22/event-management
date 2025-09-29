import { View, FlatList, RefreshControl, StyleSheet } from "react-native";
import React, { useState } from "react";
import Header from "../../components/user/home/Header";
import CategoryGroup from "../../components/user/home/CategoryGroup";

export default function Index() {
  const [refreshing, setRefreshing] = useState(false);
  const [triggerUpdate, setTriggerUpdate] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTriggerUpdate((prev) => !prev);
    setRefreshing(false);
  };

  const components = [
    { id: "1", component: <Header /> },
    { id: "2", component: <CategoryGroup triggerUpdate={triggerUpdate} /> },
  ];

  return (
    <View style={{ backgroundColor: "#fff", height: "100%" }}>
      <FlatList
        data={components}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <View>{item.component}</View>}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({});
