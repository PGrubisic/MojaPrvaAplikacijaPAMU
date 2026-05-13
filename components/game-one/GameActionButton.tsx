import { Pressable, StyleSheet, Text } from "react-native";

type GameActionButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "start" | "restart";
};

export default function GameActionButton({ title, onPress, variant = "start" }: GameActionButtonProps) {
  return (
    <Pressable 
      style={[styles.button, variant === "restart" && styles.restartButton]} 
      onPress={onPress}
    >
      <Text style={[styles.text, variant === "restart" && styles.restartText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 15, paddingHorizontal: 30, borderRadius: 12, backgroundColor: "#22c55e", alignItems: "center", minWidth: 200 },
  restartButton: { backgroundColor: "#dbeafe", marginTop: 15 },
  text: { color: "#fff", fontSize: 18, fontWeight: "700" },
  restartText: { color: "#1d4ed8" },
});