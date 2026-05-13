import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import AuthButton from "../ui/AuthButton";
import AuthInput from "../ui/AuthInput";
import ErrorMessage from "../ui/ErrorMessage";

type LoggedOutViewProps = {
  email: string; password: string; errorMessage: string;
  setEmail: (v: string) => void; setPassword: (v: string) => void; onLogin: () => void;
};

export default function LoggedOutView({ email, password, errorMessage, setEmail, setPassword, onLogin }: LoggedOutViewProps) {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Ionicons name="person-circle-outline" size={72} color="#1f6feb" />
        <Text style={styles.title}>Prijava</Text>
        <AuthInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <AuthInput placeholder="Lozinka" value={password} onChangeText={setPassword} secureTextEntry />
        <ErrorMessage message={errorMessage} />
        <AuthButton title="Prijava" onPress={onLogin} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#eef3f8", justifyContent: "center", alignItems: "center", padding: 20 },
  card: { width: "100%", maxWidth: 380, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 24, alignItems: "center", elevation: 4 },
  title: { fontSize: 28, fontWeight: "700", color: "#111827", marginTop: 10, marginBottom: 18 },
});