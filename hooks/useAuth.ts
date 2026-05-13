import { onAuthStateChanged, signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import { auth, firestore } from "../firebaseConfig";

type Profile = { name: string; age: string; city: string; bio: string; };

export function useAuth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile>({ name: "", age: "", city: "", bio: "" });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setLoggedIn(true);
        const data = await loadProfile(firebaseUser.uid);
        setProfile(data);
      } else {
        setUser(null);
        setLoggedIn(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      const docRef = doc(firestore, "users", userId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        return { 
          name: data.name || "", 
          age: data.age || "", 
          city: data.city || "", 
          bio: data.bio || "" 
        } as Profile;
      }
      return { name: "", age: "", city: "", bio: "" };
    } catch (e) {
      return { name: "", age: "", city: "", bio: "" };
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setErrorMsg("");
    } catch (error: any) {
      setErrorMsg("Pogrešna prijava.");
    }
  };

  const handleSaveProfile = async () => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;
    try {
      await setDoc(doc(firestore, "users", userId), profile, { merge: true });
      Alert.alert("Uspjeh", "Podaci su spremljeni.");
    } catch (e) {
      setErrorMsg("Greška pri spremanju.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  return {
    email, setEmail,
    password, setPassword,
    errorMsg,
    loggedIn,
    user,
    profile, setProfile,
    handleLogin,
    handleSaveProfile,
    handleLogout
  };
}