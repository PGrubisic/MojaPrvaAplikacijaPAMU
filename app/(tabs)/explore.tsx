import HardwareFeatureCard from "@/components/hardware/HardwareFeatureCard";
import SensorValueRow from "@/components/hardware/SensorValueRow";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { Accelerometer, Magnetometer } from "expo-sensors";
import { useEffect, useState } from "react";
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, Vibration, View } from "react-native";

type Vector3 = { x: number; y: number; z: number; };

export default function ExploreScreen() {
  const [locationText, setLocationText] = useState("Lokacija još nije dohvaćena.");
  const [accelerometerEnabled, setAccelerometerEnabled] = useState(false);
  const [magnetometerEnabled, setMagnetometerEnabled] = useState(false);
  const [accelerometerData, setAccelerometerData] = useState<Vector3>({ x: 0, y: 0, z: 0 });
  const [magnetometerData, setMagnetometerData] = useState<Vector3>({ x: 0, y: 0, z: 0 });
  const [imageUri, setImageUri] = useState<string | null>(null);

  // Akcelerometar
  useEffect(() => {
    let sub: any;
    if (accelerometerEnabled) {
      Accelerometer.setUpdateInterval(500);
      sub = Accelerometer.addListener(setAccelerometerData);
    }
    return () => sub && sub.remove();
  }, [accelerometerEnabled]);

  // Magnetometar
  useEffect(() => {
    let sub: any;
    if (magnetometerEnabled) {
      Magnetometer.setUpdateInterval(500);
      sub = Magnetometer.addListener(setMagnetometerData);
    }
    return () => sub && sub.remove();
  }, [magnetometerEnabled]);

  const getCurrentLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return Alert.alert("Greška", "Dozvola odbijena.");
    const location = await Location.getCurrentPositionAsync({});
    setLocationText(`Lat: ${location.coords.latitude.toFixed(6)}\nLng: ${location.coords.longitude.toFixed(6)}`);
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") return Alert.alert("Greška", "Dozvola odbijena.");
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.7 });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") return Alert.alert("Greška", "Dozvola odbijena.");
    const result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.7 });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Ionicons name="hardware-chip-outline" size={42} color="#2563EB" />
        <Text style={styles.title}>Hardware funkcije</Text>
      </View>

      <HardwareFeatureCard title="GPS Lokacija" description="Trenutne koordinate uređaja.">
        <Text style={styles.output}>{locationText}</Text>
        <ActionButton title="Dohvati lokaciju" onPress={getCurrentLocation} />
      </HardwareFeatureCard>

      <HardwareFeatureCard title="Akcelerometar" description="Prati kretanje uređaja.">
        <View style={styles.statusRow}>
            <Text style={[styles.statusTag, { backgroundColor: accelerometerEnabled ? '#dcfce7' : '#fee2e2' }]}>
                {accelerometerEnabled ? "AKTIVNO" : "ISKLJUČENO"}
            </Text>
        </View>
        <SensorValueRow label="x" value={accelerometerData.x} />
        <SensorValueRow label="y" value={accelerometerData.y} />
        <SensorValueRow label="z" value={accelerometerData.z} />
        <ActionButton title={accelerometerEnabled ? "Zaustavi" : "Pokreni"} onPress={() => setAccelerometerEnabled(!accelerometerEnabled)} />
      </HardwareFeatureCard>

      <HardwareFeatureCard title="Kamera i galerija" description="Snimi ili odaberi sliku.">
        {imageUri && (
            <>
                <Image source={{ uri: imageUri }} style={styles.previewImage} />
                <Pressable onPress={() => setImageUri(null)} style={styles.resetBtn}>
                    <Text style={styles.resetText}>Obriši sliku</Text>
                </Pressable>
            </>
        )}
        <View style={styles.buttonRow}>
          <ActionButton title="Kamera" onPress={takePhoto} compact />
          <ActionButton title="Galerija" onPress={pickImage} compact />
        </View>
      </HardwareFeatureCard>

      <HardwareFeatureCard title="Vibracije" description="Testiraj vibracijski motor.">
        <ActionButton title="Vibriraj" onPress={() => Vibration.vibrate([300, 150, 300])} />
      </HardwareFeatureCard>
    </ScrollView>
  );
}

function ActionButton({ title, onPress, compact = false }: { title: string; onPress: () => void; compact?: boolean; }) {
  return (
    <Pressable style={[styles.button, compact && styles.compactButton]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#eef3f8" },
  content: { padding: 18, paddingBottom: 32 },
  header: { alignItems: "center", marginBottom: 18 },
  title: { fontSize: 28, fontWeight: "800", color: "#111827", marginTop: 8 },
  output: { backgroundColor: "#f8fafc", borderRadius: 12, padding: 12, color: "#111827", marginBottom: 10 },
  button: { marginTop: 12, backgroundColor: "#2563EB", borderRadius: 12, paddingVertical: 12, alignItems: "center" },
  compactButton: { flex: 1, marginHorizontal: 4 },
  buttonText: { color: "#ffffff", fontWeight: "700" },
  buttonRow: { flexDirection: "row", marginHorizontal: -4 },
  previewImage: { width: "100%", height: 180, borderRadius: 14, marginBottom: 10 },
  statusRow: { marginBottom: 10, alignItems: 'flex-start' },
  statusTag: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, fontSize: 10, fontWeight: 'bold' },
  resetBtn: { alignSelf: 'center', marginBottom: 10 },
  resetText: { color: '#ef4444', fontWeight: '600' }
});