import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "@/utils/auth/useAuth";
import { useRouter } from "expo-router";
import StatusBar from "expo-status-bar";
import { Flame, ChevronLeft } from "lucide-react-native";

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signIn, signUp } = useAuth();

  const handleSignIn = async () => {
    await signIn();
  };

  const handleSignUp = async () => {
    await signUp();
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <StatusBar style="dark" />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top,
          paddingHorizontal: 16,
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: "#E0E0E0",
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ padding: 8, marginLeft: -8 }}
        >
          <ChevronLeft size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingVertical: 32,
          flexGrow: 1,
          justifyContent: "center",
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={{ alignItems: "center", marginBottom: 32 }}>
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              backgroundColor: "#fff7ed",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Flame size={32} color="#FF6B35" />
          </View>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",
              color: "#000",
              marginBottom: 8,
            }}
          >
            RoastMySaaS
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: "#666",
              textAlign: "center",
              lineHeight: 24,
            }}
          >
            Get honest AI feedback on your landing page
          </Text>
        </View>

        {/* Sign In Button */}
        <TouchableOpacity
          onPress={handleSignIn}
          style={{
            backgroundColor: "#FF6B35",
            paddingVertical: 14,
            borderRadius: 12,
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Sign In
          </Text>
        </TouchableOpacity>

        {/* Sign Up Button */}
        <TouchableOpacity
          onPress={handleSignUp}
          style={{
            backgroundColor: "#f9fafb",
            borderWidth: 1,
            borderColor: "#E0E0E0",
            paddingVertical: 14,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#000",
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Create Account
          </Text>
        </TouchableOpacity>

        {/* Info Text */}
        <Text
          style={{
            fontSize: 12,
            color: "#666",
            textAlign: "center",
            marginTop: 20,
            lineHeight: 18,
          }}
        >
          By signing in, you agree to our Terms of Service and Privacy Policy
        </Text>
      </ScrollView>
    </View>
  );
}
