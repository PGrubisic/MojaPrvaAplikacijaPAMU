import { StyleSheet, Text } from "react-native";

export default function ErrorMessage({ message }: { message: string }) {
  if (!message) return null;
  return <Text style={styles.error}>{message}</Text>;
}

const styles = StyleSheet.create({
  error: { width: "100%", color: "#DC2626", marginBottom: 12, textAlign: "center" },
});