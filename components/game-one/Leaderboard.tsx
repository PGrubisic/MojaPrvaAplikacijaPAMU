import { fetchLeaderboard } from "@/services/ScoreService";
import type { LeaderboardUser } from "@/types/leaderboard";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const data = await fetchLeaderboard();
      setLeaderboard(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <ActivityIndicator size="small" color="#2563EB" style={{ marginVertical: 20 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 Leaderboard (Top 10)</Text>
      {leaderboard.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <Text style={styles.rank}>{index + 1}.</Text>
          <Text style={styles.username}>{item.username}</Text>
          <Text style={styles.score}>{item.score} pts</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginTop: 25, borderTopWidth: 1, borderTopColor: "#E5E7EB", paddingTop: 15 },
  title: { fontSize: 18, fontWeight: "700", color: "#111827", marginBottom: 12, textAlign: "center" },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F3F4F6" },
  rank: { width: 30, fontWeight: "bold", color: "#6b7280" },
  username: { flex: 1, color: "#374151" },
  score: { fontWeight: "700", color: "#2563EB" }
});