import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ToastAndroid,
  Image,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, db } from "../../config/FirebaseConfig";
import { collection, doc, setDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RadioButton } from "react-native-paper";

export default function Signup() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);

  const onCreateAccount = async () => {
    if (!email || !password || !userName || !role) {
      ToastAndroid.show("Enter all details", ToastAndroid.SHORT);
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await updateProfile(user, { displayName: userName });

      await setDoc(doc(collection(db, "users"), user.uid), {
        uid: user.uid,
        name: userName,
        email: user.email,
        role,
      });

      await AsyncStorage.setItem("userRole", role);

      router.replace(role === "student" ? "(tabs)" : "admin");
    } catch (error) {
      console.log(error.code);
      if (error.code === "auth/email-already-in-use") {
        ToastAndroid.show("Email already exists", ToastAndroid.SHORT);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <View style={styles.topContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={require("./../../assets/images/collegigologo.png")}
            style={styles.image}
          />
        </View>
        <Text style={styles.title}>Signup</Text>
        <Text style={styles.content}>
          You're just one step away from something great!
        </Text>
      </View>

      <View style={{ padding: 20 }}>
        <View style={styles.container}>
          <Text style={styles.label}>Select Role:</Text>
          <View style={styles.radioContainer}>
            <View style={styles.radioOption}>
              <RadioButton
                value="student"
                status={role === "student" ? "checked" : "unchecked"}
                onPress={() => setRole("student")}
              />
              <Text style={styles.radioText}>Student</Text>
            </View>

            <View style={styles.radioOption}>
              <RadioButton
                value="organizer"
                status={role === "organizer" ? "checked" : "unchecked"}
                onPress={() => setRole("organizer")}
              />
              <Text style={styles.radioText}>Organizer</Text>
            </View>
          </View>

          <TextInput
            placeholder="Full Name"
            style={styles.input}
            onChangeText={setUserName}
          />
          <TextInput
            placeholder="Email Address"
            style={styles.input}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
          <TextInput
            placeholder="Password"
            style={styles.input}
            secureTextEntry
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={[styles.signupButton, loading && styles.disabledButton]}
            onPress={onCreateAccount}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.signupText}>Sign Up</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.login}>
        Already have an Account ?
        <TouchableOpacity onPress={() => router.push("login/login")}>
          <Text style={styles.button}>{"  "}Login</Text>
        </TouchableOpacity>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topContainer: {
    height: 400,
    width: "100%",
    backgroundColor: "#007fff",
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
    alignItems: "center",
  },
  imageContainer: {
    marginTop: 50,
    height: 70,
    width: 70,
    backgroundColor: "#fff",
    borderRadius: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    height: 40,
    width: 40,
  },
  title: {
    fontSize: 30,
    fontFamily: "outfit-bold",
    color: "#fff",
    marginTop: 15,
  },
  content: {
    marginTop: 6,
    fontSize: 16,
    fontFamily: "outfit-regular",
    color: "#fff",
    marginHorizontal: 90,
    textAlign: "center",
  },
  container: {
    marginTop: -150,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 6,
    paddingVertical: 30,
    paddingHorizontal: 24,
  },
  input: {
    width: "100%",
    padding: 14,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginBottom: 16,
    fontFamily: "outfit-regular",
  },
  label: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    marginBottom: 5,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  radioText: {
    fontSize: 16,
    fontFamily: "outfit-regular",
  },
  signupButton: {
    backgroundColor: "#007fff",
    padding: 12,
    borderRadius: 5,
    marginTop: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  signupText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "outfit-regular",
  },
  login: {
    fontSize: 16,
    fontFamily: "outfit-regular",
    textAlign: "center",
  },
  button: {
    fontSize: 16,
    fontFamily: "outfit-medium",
    color: "#007fff",
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
});
