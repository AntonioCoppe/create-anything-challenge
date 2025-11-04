import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, LogOut } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/utils/auth/useAuth";
import useUser from "@/utils/auth/useUser";
import StatusBar from "expo-status-bar";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signOut, isAuthenticated } = useAuth();
  const { data: user, loading } = useUser();

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/", redirect: true });
  };

  if (!isAuthenticated) {
    return (
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <StatusBar style="dark" />
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 16, color: "#666" }}>
            Please sign in to access settings
          </Text>
        </View>
      </View>
    );
  }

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
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ padding: 8 }}>
          <ChevronLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: "#000",
            marginLeft: 8,
          }}
        >
          Settings
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingVertical: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <ActivityIndicator size="large" color="#FF6B35" />
        ) : (
          <>
            {/* Profile Section */}
            <View
              style={{
                backgroundColor: "#f9fafb",
                borderWidth: 1,
                borderColor: "#E0E0E0",
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 16,
                marginBottom: 20,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: "#999",
                  marginBottom: 8,
                }}
              >
                ACCOUNT
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: "#000",
                  marginBottom: 4,
                }}
              >
                {user?.name || user?.email}
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: "#666",
                }}
              >
                {user?.email}
              </Text>
            </View>

            {/* Subscription Section */}
            <View
              style={{
                backgroundColor: "#f9fafb",
                borderWidth: 1,
                borderColor: "#E0E0E0",
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 16,
                marginBottom: 20,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: "#999",
                  marginBottom: 8,
                }}
              >
                SUBSCRIPTION
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: "#000",
                  }}
                >
                  {user?.subscription_tier === "pro" ? "Pro Plan" : "Free Plan"}
                </Text>
                <View
                  style={{
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    backgroundColor:
                      user?.subscription_tier === "pro" ? "#FF6B35" : "#E0E0E0",
                    borderRadius: 6,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: "600",
                      color:
                        user?.subscription_tier === "pro" ? "white" : "#666",
                    }}
                  >
                    {user?.subscription_tier?.toUpperCase()}
                  </Text>
                </View>
              </View>

              <View
                style={{
                  paddingTop: 12,
                  borderTopWidth: 1,
                  borderTopColor: "#E0E0E0",
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    color: "#666",
                    marginBottom: 4,
                  }}
                >
                  Monthly roasts used:{" "}
                  <Text style={{ fontWeight: "600", color: "#000" }}>
                    {user?.monthly_roasts_used || 0} of{" "}
                    {user?.subscription_tier === "pro" ? "∞" : "1"}
                  </Text>
                </Text>
              </View>
            </View>

            {/* Upgrade Button */}
            {user?.subscription_tier !== "pro" && (
              <TouchableOpacity
                style={{
                  backgroundColor: "#FF6B35",
                  paddingVertical: 14,
                  borderRadius: 12,
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  Upgrade to Pro
                </Text>
              </TouchableOpacity>
            )}

            {/* Sign Out Button */}
            <TouchableOpacity
              onPress={handleLogout}
              style={{
                backgroundColor: "#FEE2E2",
                paddingVertical: 14,
                borderRadius: 12,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <LogOut size={18} color="#DC2626" />
              <Text
                style={{
                  color: "#DC2626",
                  fontSize: 16,
                  fontWeight: "600",
                }}
              >
                Sign Out
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
}
