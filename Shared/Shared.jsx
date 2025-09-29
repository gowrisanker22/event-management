import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { db } from "../config/FirebaseConfig";
import { auth } from "../config/FirebaseConfig";

export const getFavList = async () => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) return null;

    const userEmail = currentUser.email;
    const docRef = doc(db, "userFavEvent", userEmail);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      await setDoc(docRef, { email: userEmail, favourites: [] });
      return { email: userEmail, favourites: [] };
    }
  } catch (error) {
    console.error("Error fetching favorites:", error);
    return null;
  }
};

export const addToFav = async (eventId) => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) return;

    const userEmail = currentUser.email;
    const docRef = doc(db, "userFavEvent", userEmail);

    // Ensure document exists before updating
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
      await setDoc(docRef, { email: userEmail, favourites: [] });
    }

    await updateDoc(docRef, {
      favourites: arrayUnion(eventId),
    });

    console.log(`Event ${eventId} added to favorites.`);
  } catch (error) {
    console.error("Error adding event to favorites:", error);
  }
};

export const removeFromFav = async (eventId) => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) return;

    const userEmail = currentUser.email;
    const docRef = doc(db, "userFavEvent", userEmail);

    // Ensure document exists before updating
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) return;

    await updateDoc(docRef, {
      favourites: arrayRemove(eventId),
    });

    console.log(`Event ${eventId} removed from favorites.`);
  } catch (error) {
    console.error("Error removing event from favorites:", error);
  }
};

export default {
  getFavList,
  addToFav,
  removeFromFav,
};
