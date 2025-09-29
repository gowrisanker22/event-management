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
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../config/FirebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // Loader state

  const onSignInClick = async () => {
    if (!email || !password) {
      ToastAndroid.show("Enter all details", ToastAndroid.SHORT);
      return;
    }

    setLoading(true); // Start loader

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));

      if (userDoc.exists()) {
        const userData = userDoc.data();
        await AsyncStorage.setItem("userRole", userData.role);

        router.replace(userData.role === "student" ? "(tabs)" : "admin");
      } else {
        ToastAndroid.show("User data not found", ToastAndroid.SHORT);
      }
    } catch (error) {
      console.log(error.code);
      if (error.code === "auth/invalid-credential") {
        ToastAndroid.show("Invalid email or password", ToastAndroid.SHORT);
      }
    } finally {
      setLoading(false); // Stop loader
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
        <Text style={styles.title}>Login</Text>
        <Text style={styles.content}>
          Good to see you again! Let’s pick up where we left off.
        </Text>
      </View>

      <View style={{ padding: 20 }}>
        <View style={styles.container}>
          <TextInput
            placeholder="Email"
            style={[styles.input, { marginTop: 20 }]}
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
            style={[styles.loginbutton, loading && styles.disabledButton]}
            onPress={onSignInClick}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.signupText}>Login</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "center" }}>
        <Text style={styles.login}>Don't have an Account?</Text>
        <TouchableOpacity onPress={() => router.push("login/signup")}>
          <Text style={styles.button}>{"  "}SignUp</Text>
        </TouchableOpacity>
      </View>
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
    marginHorizontal: 80,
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
  loginbutton: {
    backgroundColor: "#007fff",
    padding: 12,
    borderRadius: 5,
    marginTop: 20,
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
