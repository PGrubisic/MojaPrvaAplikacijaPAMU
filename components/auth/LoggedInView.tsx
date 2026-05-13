import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import AuthButton from "../ui/AuthButton";
import AuthInput from "../ui/AuthInput";
import ErrorMessage from "../ui/ErrorMessage";

type Props = {
  profile: { name: string; age: string; city: string; bio: string };
  errorMessage: string;
  onChangeName: (v: string) => void;
  onChangeAge: (v: string) => void;
  onChangeCity: (v: string) => void; // Dodano
  onChangeBio: (v: string) => void;
  onSaveProfile: () => void;
  onLogout: () => void;
};

export default function LoggedInView({ profile, errorMessage, onChangeName, onChangeAge, onChangeCity, onChangeBio, onSaveProfile, onLogout }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Ionicons name="person-circle-outline" size={72} color="#1f6feb" />
        <Text style={styles.title}>Moj profil</Text>
        
        <AuthInput placeholder="Ime" value={profile.name} onChangeText={onChangeName} />
        <AuthInput placeholder="Dob" value={profile.age} onChangeText={onChangeAge} keyboardType="numeric" />
        
        {/* NOVO POLJE ZA GRAD */}
        <AuthInput placeholder="Grad" value={profile.city} onChangeText={onChangeCity} />
        
        <AuthInput placeholder="O meni" value={profile.bio} onChangeText={onChangeBio} multiline />
        
        <ErrorMessage message={errorMessage} />
        <AuthButton title="Spremi profil" onPress={onSaveProfile} />
        <AuthButton title="Odjavi se" onPress={onLogout} variant="secondary" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#eef3f8" },
  card: { width: "100%", maxWidth: 420, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 22, alignItems: "center", elevation: 4 },
  title: { fontSize: 24, fontWeight: "700", color: "#111827", marginTop: 8, marginBottom: 18 },
});