import AddGameModal from "@/components/games/AddGameModal";
import GameCard from "@/components/games/GameCard";
import { auth, firestore } from "@/firebaseConfig"; // Dodaj auth ovdje
import { useAuth } from "@/hooks/useAuth";
import type { Game } from "@/types/game";
import { Ionicons } from "@expo/vector-icons"; // Za ikonu brisanja
import { useFocusEffect, useRouter } from "expo-router";
import { addDoc, collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function GamesScreen() {
  const { loggedIn } = useAuth();
  const router = useRouter();
  const currentUserId = auth.currentUser?.uid; // Dohvaćamo ID trenutnog korisnika

  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);

  const [gameTitle, setGameTitle] = useState("");
  const [gameDescription, setGameDescription] = useState("");
  const [gameImageUrl, setGameImageUrl] = useState("");
  const [gameRoute, setGameRoute] = useState("");

  const fetchGames = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(firestore, "games"));
      const list = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as any),
      })) as Game[];
      setGames(list);
    } catch (e) {
      Alert.alert("Greška", "Ne mogu učitati igre.");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchGames(); }, []));

  const handleAddGame = async () => {
    // 1. Validacija rute (Dodatni zadatak)
    if (!gameRoute.startsWith("/")) {
      return Alert.alert("Greška", "Route mora početi sa '/' (npr. /game-one)");
    }

    if (!gameTitle || !gameDescription || !gameImageUrl || !loggedIn) return;

    const newGame = {
      title: gameTitle,
      description: gameDescription,
      imageUrl: gameImageUrl,
      route: gameRoute,
      ownerId: currentUserId, // 4. Dodaj ownerId (Dodatni zadatak)
    };

    try {
      const docRef = await addDoc(collection(firestore, "games"), newGame);
      setGames([...games, { id: docRef.id, ...newGame } as Game]);
      setModalVisible(false);
      setGameTitle(""); setGameDescription(""); setGameImageUrl(""); setGameRoute("");
      Alert.alert("Uspjeh", "Igra dodana!");
    } catch (e) { Alert.alert("Greška", "Spremanje nije uspjelo."); }
  };

  // 3. Brisanje igre (Dodatni zadatak)
  const handleDelete = async (gameId: string) => {
    Alert.alert("Brisanje", "Jesi li siguran?", [
      { text: "Odustani", style: "cancel" },
      { 
        text: "Obriši", 
        style: "destructive", 
        onPress: async () => {
          try {
            await deleteDoc(doc(firestore, "games", gameId));
            setGames(games.filter(g => g.id !== gameId));
          } catch (e) { Alert.alert("Greška", "Nije moguće obrisati."); }
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dostupne igre</Text>
      
      <Pressable 
        style={[styles.addButton, !loggedIn && styles.disabledButton]} 
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addButtonText}>+ Dodaj novu igru</Text>
      </Pressable>

      {loading ? ( // 2. Loading stanje (Dodatni zadatak)
        <ActivityIndicator size="large" color="#1f6feb" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={games}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <Pressable style={{ flex: 1 }} onPress={() => router.push(item.route as any)}>
                <GameCard game={item} />
              </Pressable>
              
              {/* Gumb za brisanje - samo ako je korisnik vlasnik */}
              {loggedIn && (item as any).ownerId === currentUserId && (
                <Pressable onPress={() => handleDelete(item.id)} style={styles.deleteIcon}>
                  <Ionicons name="trash-outline" size={24} color="#ef4444" />
                </Pressable>
              )}
            </View>
          )}
        />
      )}

      <AddGameModal 
        visible={modalVisible} title={gameTitle} description={gameDescription} 
        imageUrl={gameImageUrl} route={gameRoute}
        onChangeTitle={setGameTitle} onChangeDescription={setGameDescription} 
        onChangeImageUrl={setGameImageUrl} onChangeRoute={setGameRoute}
        onClose={() => setModalVisible(false)} onSubmit={handleAddGame}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eef3f8", padding: 20, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: "800", color: "#111827", marginBottom: 20 },
  addButton: { backgroundColor: "#1f6feb", padding: 15, borderRadius: 12, marginBottom: 20, alignItems: "center" },
  disabledButton: { backgroundColor: "#9ca3af" },
  addButtonText: { color: "#fff", fontWeight: "700" },
  cardWrapper: { flexDirection: 'row', alignItems: 'center', position: 'relative' },
  deleteIcon: { padding: 10, marginLeft: 5 }
});