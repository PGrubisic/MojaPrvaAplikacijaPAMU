import type { LeaderboardUser } from "@/types/leaderboard";
import type { User } from "firebase/auth";
import {
    collection,
    doc,
    getDoc,
    getDocs,
    increment,
    limit,
    orderBy,
    query,
    serverTimestamp,
    setDoc,
} from "firebase/firestore";
import { firestore } from "../firebaseConfig";

const CORRECT_ANSWER_POINTS = 5;
const WRONG_ANSWER_POINTS = -7;

export const updateUserScore = async (user: User, isCorrect: boolean) => {
  const userRef = doc(firestore, "users", user.uid);
  
  // Dohvaćamo trenutni score da provjerimo hoće li pasti ispod 0
  const userSnap = await getDoc(userRef);
  const currentScore = userSnap.exists() ? (userSnap.data().score || 0) : 0;

  let pointsChange = isCorrect ? CORRECT_ANSWER_POINTS : WRONG_ANSWER_POINTS;

  // Dodatni zadatak: Onemogući negativan score
  if (!isCorrect && (currentScore + pointsChange < 0)) {
    pointsChange = -currentScore; // Oduzmi samo onoliko koliko ima do nule
  }

  await setDoc(
    userRef,
    {
      username: user.email ?? "Anonimni korisnik",
      score: increment(pointsChange),
      updatedAt: serverTimestamp(),
      gamesPlayed: increment(1), // Dodatni zadatak: Broj partija
    },
    { merge: true }
  );

  return pointsChange;
};

export const fetchLeaderboard = async (): Promise<LeaderboardUser[]> => {
  const leaderboardQuery = query(
    collection(firestore, "users"),
    orderBy("score", "desc"),
    limit(10)
  );

  const snapshot = await getDocs(leaderboardQuery);

  return snapshot.docs.map((document) => {
    const data = document.data();
    return {
      id: document.id,
      username: data.username || "Korisnik",
      score: data.score || 0,
    };
  });
};