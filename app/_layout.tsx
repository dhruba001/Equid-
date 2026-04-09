import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      {/* 
        Tailwind 'content' must scan app/ and src/ based on our tailwind.config.js.
        We apply the base Fintech background here.
      */}
      <View className="flex-1 bg-background dark:bg-background-dark">
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }} />
      </View>
    </SafeAreaProvider>
  );
}
