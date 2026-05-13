import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type AddGameModalProps = {
  visible: boolean;
  title: string;
  description: string;
  imageUrl: string;
  route: string; // Ovo je dodano
  onChangeTitle: (value: string) => void;
  onChangeDescription: (value: string) => void;
  onChangeImageUrl: (value: string) => void;
  onChangeRoute: (value: string) => void; // Ovo je dodano
  onClose: () => void;
  onSubmit: () => void;
};

export default function AddGameModal({
  visible,
  title,
  description,
  imageUrl,
  route,
  onChangeTitle,
  onChangeDescription,
  onChangeImageUrl,
  onChangeRoute,
  onClose,
  onSubmit,
}: AddGameModalProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.backdrop}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.content}
        >
          <Text style={styles.modalTitle}>Dodaj novu igru</Text>

          <TextInput
            placeholder="Naslov igre (npr. Game One)"
            value={title}
            onChangeText={onChangeTitle}
            style={styles.input}
            placeholderTextColor="#9ca3af"
          />

          <TextInput
            placeholder="Opis igre"
            value={description}
            onChangeText={onChangeDescription}
            style={[styles.input, styles.textArea]}
            multiline
            placeholderTextColor="#9ca3af"
          />

          <TextInput
            placeholder="URL slike"
            value={imageUrl}
            onChangeText={onChangeImageUrl}
            style={styles.input}
            autoCapitalize="none"
            placeholderTextColor="#9ca3af"
          />

          {/* NOVO POLJE ZA RUTU */}
          <TextInput
            placeholder="Route (npr. /game-one)"
            value={route}
            onChangeText={onChangeRoute}
            style={styles.input}
            autoCapitalize="none"
            placeholderTextColor="#9ca3af"
          />

          <Pressable style={styles.primaryButton} onPress={onSubmit}>
            <Text style={styles.primaryButtonText}>Spremi u bazu</Text>
          </Pressable>

          <Pressable style={styles.secondaryButton} onPress={onClose}>
            <Text style={styles.secondaryButtonText}>Odustani</Text>
          </Pressable>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 20,
  },
  content: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 25,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 12,
    backgroundColor: "#f9fafb",
    color: "#111827",
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  primaryButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryButton: {
    marginTop: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#6b7280",
    fontWeight: "600",
  },
});