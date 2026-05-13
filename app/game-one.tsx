import GameActionButton from "@/components/game-one/GameActionButton";
import Leaderboard from "@/components/game-one/Leaderboard";
import NumberDisplay from "@/components/game-one/NumberDisplay";
import SumAnswerInput from "@/components/game-one/SumAnswerInput";
import { firestore } from "@/firebaseConfig";
import { useAuth } from "@/hooks/useAuth";
import { updateUserScore } from "@/services/ScoreService";
import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, View } from "react-native";

export default function GameOneScreen() {
  const { user, loggedIn, profile } = useAuth();
  const [numbers, setNumbers] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sum, setSum] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [message, setMessage] = useState("");
  const [gameStarted, setGameStarted] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userStats, setUserStats] = useState({ score: 0, gamesPlayed: 0, lastPlayed: "" });

  // Slušaj promjene bodova u realnom vremenu za trenutnog korisnika
  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(doc(firestore, "users", user.uid), (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setUserStats({
          score: data.score || 0,
          gamesPlayed: data.gamesPlayed || 0,
          lastPlayed: data.updatedAt ? data.updatedAt.toDate().toLocaleDateString("hr-HR") : "Nikad"
        });
      }
    });
    return () => unsub();
  }, [user]);

  const generateNumbers = () => {
    const nums = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10));
    setNumbers(nums);
    setSum(nums.reduce((a, b) => a + b, 0));
    setCurrentIndex(0);
    setShowInput(false);
    setUserInput("");
    setMessage("");
    setGameStarted(true);
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (!gameStarted || showInput) return;
    const timer = setTimeout(() => {
      if (currentIndex < 9) setCurrentIndex(prev => prev + 1);
      else setShowInput(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, [currentIndex, gameStarted, showInput]);

  const handleSubmit = async () => {
    if (!loggedIn || !user) {
      setMessage("Prijavi se!");
      return;
    }
    const val = parseInt(userInput);
    if (isNaN(val)) return setMessage("Unesi broj!");

    try {
      setIsSubmitting(true);
      const isCorrect = val === sum;
      
      // Animacija/Alert (Dodatni zadatak)
      if (isCorrect) Alert.alert("Bravo!", "Točan zbroj!");

      await updateUserScore(user, isCorrect);
      setMessage(isCorrect ? "Točan odgovor!" : "Netočan odgovor.");
      setRefreshKey(prev => prev + 1);
    } catch (e) {
      setMessage("Greška pri spremanju.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {!gameStarted ? (
        <View style={styles.card}>
          <Text style={styles.title}>Memory Sum</Text>
          <GameActionButton title="ZAPOČNI" onPress={generateNumbers} />
        </View>
      ) : !showInput ? (
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.counter}>{currentIndex + 1} / 10</Text>
          <NumberDisplay value={numbers[currentIndex]} />
        </View>
      ) : (
        <View style={styles.resultCard}>
          <SumAnswerInput value={userInput} onChangeText={setUserInput} onSubmit={handleSubmit} />
          {!message && !isSubmitting && <GameActionButton title="POTVRDI" onPress={handleSubmit} />}
          {isSubmitting && <ActivityIndicator color="#2563EB" />}
          
          {message && (
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.message}>{message}</Text>
              <GameActionButton title="PONOVO" onPress={generateNumbers} variant="restart" />
            </View>
          )}

          {/* TVOJA STATISTIKA (Dodatni zadaci) */}
          <View style={styles.myStats}>
            <Text style={styles.statsTitle}>Tvoj učinak ({profile.name || user?.email})</Text>
            <View style={styles.statsRow}>
              <Text>Ukupno bodova: <Text style={{fontWeight:'bold'}}>{userStats.score}</Text></Text>
              <Text>Partija: <Text style={{fontWeight:'bold'}}>{userStats.gamesPlayed}</Text></Text>
            </View>
            <Text style={styles.lastDate}>Zadnja igra: {userStats.lastPlayed}</Text>
          </View>

          <Leaderboard key={refreshKey} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, justifyContent: 'center', backgroundColor: '#eef3f8' },
  card: { backgroundColor: '#fff', padding: 30, borderRadius: 20, alignItems: 'center' },
  resultCard: { backgroundColor: '#fff', padding: 20, borderRadius: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  counter: { fontSize: 20, color: '#2563EB', fontWeight: 'bold', marginBottom: 10 },
  message: { fontSize: 20, fontWeight: 'bold', marginVertical: 15 },
  myStats: { marginTop: 20, padding: 15, backgroundColor: '#f0f7ff', borderRadius: 15, borderWidth: 1, borderColor: '#dbeafe' },
  statsTitle: { fontWeight: 'bold', marginBottom: 5, color: '#1e40af' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  lastDate: { fontSize: 11, color: '#64748b', marginTop: 5 }
});