import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

type SumAnswerInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
};

export default function SumAnswerInput({ value, onChangeText, onSubmit }: SumAnswerInputProps) {
  return (
    <View style={styles.row}>
      <TextInput
        placeholder="Unesite zbroj brojeva"
        value={value}
        onChangeText={onChangeText}
        keyboardType="numeric"
        style={styles.input}
      />
      <Pressable style={styles.iconButton} onPress={onSubmit}>
        <Ionicons name="checkmark-circle" size={45} color="#22c55e" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { width: "100%", flexDirection: "row", alignItems: "center" },
  input: { flex: 1, height: 55, borderWidth: 1, borderColor: "#d1d5db", borderRadius: 12, paddingHorizontal: 15, backgroundColor: "#fff" },
  iconButton: { marginLeft: 10 },
});