import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

// KLJUČNO: Export default mora postojati!
export default function GameTwoScreen() {
  return (
    <View style={styles.container}>
      {/* Ovo dodaje naslov u gornju traku */}
      <Stack.Screen options={{ title: "Game Two" }} />
      
      <View style={styles.card}>
        <Text style={styles.emoji}>🎮</Text>
        <Text style={styles.title}>Dobrodošli u Game Two</Text>
        <Text style={styles.description}>
          Ovaj ekran dokazuje da tvoj dinamički sustav ruta radi. 
          Sada možeš dodavati neograničen broj igara!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef3f8",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  emoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: "#4b5563",
    textAlign: "center",
    lineHeight: 22,
  },
});