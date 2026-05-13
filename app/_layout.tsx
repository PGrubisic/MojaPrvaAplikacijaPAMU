import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
// Importiraj AuthProvider iz nove contexts mape
import { AuthProvider } from "@/contexts/AuthContext";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          {/* Glavni tabovi (Auth, Games, itd.) */}
          <Stack.Screen 
            name="(tabs)" 
            options={{ headerShown: false }} 
          />
          
          {/* Ekran za Game One - Vježba 8 ga koristi za leaderboard */}
          <Stack.Screen 
            name="game-one" 
            options={{ 
              title: "Game One: Memory Sum",
              headerBackTitle: "Nazad" 
            }} 
          />

          {/* Ekran za Game Two - iz dodatnih zadataka vježbe 7 */}
          <Stack.Screen 
            name="game-two" 
            options={{ 
              title: "Game Two",
              headerBackTitle: "Nazad" 
            }} 
          />
          
          {/* Modalni prozor */}
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Informacije" }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}