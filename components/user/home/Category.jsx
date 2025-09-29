import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { db } from "../../../config/FirebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export default function Category({ category }) {
  const [categoryList, setCategoryList] = useState([]);
  const [selectCategory, setSelectCategory] = useState("All");

  useEffect(() => {
    getCategory();
  }, []);

  const getCategory = async () => {
    setCategoryList([]);
    const snapshot = await getDocs(collection(db, "category"));
    snapshot.forEach((doc) => {
      setCategoryList((categoryList) => [...categoryList, doc.data()]);
    });
  };
  return (
    <View>
      <FlatList
        data={categoryList}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => {
              setSelectCategory(item.name);
              category(item.name);
            }}
            style={{
              flex: 1,
            }}
          >
            <View
              style={[
                styles.card,
                selectCategory == item.name && styles.colorchange,
              ]}
            >
              <Text
                style={[
                  styles.text,
                  selectCategory == item.name && styles.colorchange,
                ]}
              >
                {item?.name}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 6,
    padding: 12,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderRadius: 6,
    borderColor: "#007fff",
  },
  colorchange: {
    borderColor: "#007fff",
    backgroundColor: "#007fff",
    color: "#fff",
  },
  text: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    color: "#007fff",
  },
});
