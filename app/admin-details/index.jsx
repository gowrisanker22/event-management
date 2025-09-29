import { StyleSheet, View } from "react-native";
import React, { useEffect } from "react";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import AllData from "../../components/admin/eventDetails/AllData";

export default function EventDetails() {
  const event = useLocalSearchParams();
  const navigation = useNavigation();
  const router = useRouter();

  useEffect(() => {
    navigation.setOptions({
      headerTransparent: true,
      headerTitle: "",
    });
  }, []);

  return (
    <View style={styles.conatiner}>
      <AllData event={event} />
    </View>
  );
}

const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    backgroundColor: "#fff",
    height: "100%",
  },
  registerButton: {
    padding: 18,
    backgroundColor: "#007fff",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "outfit-medium",
    color: "#fff",
  },
  bottonContainer: {
    position: "absolute",
    width: "100%",
    bottom: 0,
  },
});
