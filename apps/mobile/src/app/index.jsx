import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Flame, Upload, Share2, Settings } from "lucide-react-native";
import { useAuth } from "@/utils/auth/useAuth";
import { useRouter } from "expo-router";
import StatusBar from "expo-status-bar";

export default function Index() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return (
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <StatusBar style="dark" />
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
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Flame size={24} color="#FF6B35" />
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
                color: "#000",
              }}
            >
              RoastMySaaS
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/settings")}
            style={{ padding: 8 }}
          >
            <Settings size={24} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={{ paddingHorizontal: 16, paddingVertical: 32 }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "bold",
              color: "#000",
              marginBottom: 8,
              lineHeight: 40,
            }}
          >
            Roast My SaaS
          </Text>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "bold",
              color: "#FF6B35",
              marginBottom: 16,
              lineHeight: 40,
            }}
          >
            Get Honest AI Feedback
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: "#666",
              lineHeight: 24,
              marginBottom: 24,
            }}
          >
            Upload your landing page and let our AI roast it like a snarky VC at
            demo day.
          </Text>

          {isAuthenticated ? (
            <TouchableOpacity
              onPress={() => router.push("/upload")}
              style={{
                backgroundColor: "#FF6B35",
                paddingVertical: 14,
                paddingHorizontal: 20,
                borderRadius: 12,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Flame size={20} color="white" />
              <Text
                style={{
                  color: "white",
                  fontSize: 16,
                  fontWeight: "600",
                }}
              >
                Start Roasting
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={{ gap: 12 }}>
              <TouchableOpacity
                onPress={() => router.push("/auth")}
                style={{
                  backgroundColor: "#FF6B35",
                  paddingVertical: 14,
                  paddingHorizontal: 20,
                  borderRadius: 12,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  Get Started Free
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => router.push("/gallery")}
                style={{
                  backgroundColor: "#fff7ed",
                  borderWidth: 2,
                  borderColor: "#FF6B35",
                  paddingVertical: 14,
                  paddingHorizontal: 20,
                  borderRadius: 12,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "#FF6B35",
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  See Recent Roasts
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Features */}
        <View style={{ paddingHorizontal: 16, gap: 12, marginBottom: 24 }}>
          <View
            style={{
              backgroundColor: "#f9fafb",
              paddingHorizontal: 16,
              paddingVertical: 20,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#E0E0E0",
            }}
          >
            <Flame size={28} color="#FF6B35" style={{ marginBottom: 12 }} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#000",
                marginBottom: 8,
              }}
            >
              Surgical Roasts
            </Text>
            <Text style={{ fontSize: 14, color: "#666", lineHeight: 20 }}>
              Funny but useful AI feedback that cuts to core issues
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#f9fafb",
              paddingHorizontal: 16,
              paddingVertical: 20,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#E0E0E0",
            }}
          >
            <Upload size={28} color="#FF6B35" style={{ marginBottom: 12 }} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#000",
                marginBottom: 8,
              }}
            >
              Fix-It Plans
            </Text>
            <Text style={{ fontSize: 14, color: "#666", lineHeight: 20 }}>
              Actionable tweaks with data-backed suggestions
            </Text>
          </View>

          <View
            style={{
              backgroundColor: "#f9fafb",
              paddingHorizontal: 16,
              paddingVertical: 20,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: "#E0E0E0",
            }}
          >
            <Share2 size={28} color="#FF6B35" style={{ marginBottom: 12 }} />
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#000",
                marginBottom: 8,
              }}
            >
              Share & Learn
            </Text>
            <Text style={{ fontSize: 14, color: "#666", lineHeight: 20 }}>
              Share your roast publicly and learn from others
            </Text>
          </View>
        </View>

        {/* Pricing */}
        <View style={{ paddingHorizontal: 16 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              color: "#000",
              marginBottom: 16,
            }}
          >
            Simple Pricing
          </Text>

          <View style={{ gap: 12 }}>
            {/* Free */}
            <View
              style={{
                backgroundColor: "#fff",
                paddingHorizontal: 16,
                paddingVertical: 20,
                borderRadius: 16,
                borderWidth: 2,
                borderColor: "#FFD9C7",
              }}
            >
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: "#000",
                  marginBottom: 8,
                }}
              >
                Free
              </Text>
              <Text style={{ color: "#666", fontSize: 14, marginBottom: 16 }}>
                Get started with a taste
              </Text>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "bold",
                  color: "#000",
                  marginBottom: 4,
                }}
              >
                $0
              </Text>
              <Text style={{ color: "#666", fontSize: 14, marginBottom: 16 }}>
                /month
              </Text>
              <View style={{ gap: 8 }}>
                <Text
                  style={{
                    fontSize: 14,
                    color: "#666",
                    flexDirection: "row",
                  }}
                >
                  • 1 roast per month
                </Text>
                <Text style={{ fontSize: 14, color: "#666" }}>
                  • AI-powered roasts
                </Text>
                <Text style={{ fontSize: 14, color: "#666" }}>
                  • Basic fix-it plans
                </Text>
              </View>
            </View>

            {/* Pro */}
            <View
              style={{
                backgroundColor: "#fff",
                paddingHorizontal: 16,
                paddingVertical: 20,
                borderRadius: 16,
                borderWidth: 2,
                borderColor: "#FF6B35",
              }}
            >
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
                    fontSize: 18,
                    fontWeight: "600",
                    color: "#000",
                  }}
                >
                  Pro
                </Text>
                <View
                  style={{
                    backgroundColor: "#FF6B35",
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 8,
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      fontSize: 12,
                      fontWeight: "bold",
                    }}
                  >
                    POPULAR
                  </Text>
                </View>
              </View>
              <Text style={{ color: "#666", fontSize: 14, marginBottom: 16 }}>
                Unlimited roasting power
              </Text>
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "bold",
                  color: "#000",
                  marginBottom: 4,
                }}
              >
                $9
              </Text>
              <Text style={{ color: "#666", fontSize: 14, marginBottom: 16 }}>
                /month
              </Text>
              <View style={{ gap: 8 }}>
                <Text style={{ fontSize: 14, color: "#666" }}>
                  • Unlimited roasts
                </Text>
                <Text style={{ fontSize: 14, color: "#666" }}>
                  • Fix My Funnel (deeper audits)
                </Text>
                <Text style={{ fontSize: 14, color: "#666" }}>
                  • Priority roasts
                </Text>
              </View>

              {isAuthenticated && (
                <TouchableOpacity
                  style={{
                    backgroundColor: "#FF6B35",
                    paddingVertical: 12,
                    borderRadius: 12,
                    marginTop: 16,
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      fontSize: 14,
                      fontWeight: "600",
                    }}
                  >
                    Upgrade to Pro
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
