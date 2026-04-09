import { View, Text, Pressable } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center p-6 bg-background dark:bg-background-dark">
      {/* Main Container */}
      <View className="w-full max-w-md bg-surface dark:bg-surface-dark rounded-3xl p-8 shadow-sm">
        
        {/* Header */}
        <View className="items-center mb-8">
          <Text className="text-4xl font-extrabold text-primary dark:text-primary-dark tracking-tight">Equid</Text>
          <Text className="text-text-muted mt-2 text-center text-base">
            Flawless splits. Complete finances.
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="space-y-4">
          <Link href="/auth" asChild>
            <Pressable className="w-full bg-primary dark:bg-primary-dark py-4 rounded-xl items-center shadow-sm active:opacity-80 transition-opacity">
              <Text className="text-white font-bold text-lg">Log In</Text>
            </Pressable>
          </Link>
          
          <Link href="/auth/signup" asChild>
            <Pressable className="w-full border-2 border-primary/20 dark:border-primary-dark/30 py-4 rounded-xl items-center active:bg-slate-50 dark:active:bg-slate-800 transition-colors">
              <Text className="text-primary dark:text-primary-dark font-bold text-lg">Create Account</Text>
            </Pressable>
          </Link>
        </View>

        {/* Mock Data Demo Hook */}
        <View className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
          <Link href="/dashboard" asChild>
            <Pressable className="items-center">
              <Text className="text-success font-semibold text-sm">
                Bypass to Dashboard (Web UI Demo) &rarr;
              </Text>
            </Pressable>
          </Link>
        </View>
        
      </View>
    </View>
  );
}
