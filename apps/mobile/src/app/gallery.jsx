import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Heart } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import StatusBar from "expo-status-bar";

export default function GalleryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const { data: roasts = [], isLoading } = useQuery({
    queryKey: ["roasts", "public"],
    queryFn: async () => {
      const res = await fetch("/api/roasts/list?type=public&limit=30");
      if (!res.ok) throw new Error("Failed to fetch roasts");
      return res.json();
    },
  });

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
          Public Roasts
        </Text>
      </View>

      {isLoading ? (
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      ) : roasts.length === 0 ? (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 16,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: "#000",
              marginBottom: 8,
            }}
          >
            No roasts yet
          </Text>
          <Text style={{ fontSize: 14, color: "#666", textAlign: "center" }}>
            Be the first to share your roast in the public gallery!
          </Text>
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingHorizontal: 16, paddingVertical: 16, gap: 12 }}>
            {roasts.map((roast) => (
              <TouchableOpacity
                key={roast.id}
                onPress={() => router.push(`/result/${roast.id}`)}
                style={{
                  backgroundColor: "#f9fafb",
                  borderWidth: 1,
                  borderColor: "#E0E0E0",
                  borderRadius: 12,
                  paddingHorizontal: 12,
                  paddingVertical: 12,
                }}
              >
                {/* Header */}
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      color: "#999",
                    }}
                  >
                    {roast.anonymized_name || "Anonymous"}
                  </Text>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Heart size={14} color="#FF6B35" fill="#FF6B35" />
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "600",
                        color: "#FF6B35",
                      }}
                    >
                      {roast.likes_count}
                    </Text>
                  </View>
                </View>

                {/* Roast Preview */}
                <Text
                  style={{
                    fontSize: 13,
                    color: "#666",
                    lineHeight: 18,
                    marginBottom: 8,
                  }}
                  numberOfLines={2}
                >
                  {roast.roast_text}
                </Text>

                {/* Stats */}
                <View
                  style={{
                    flexDirection: "row",
                    gap: 12,
                    paddingTop: 8,
                    borderTopWidth: 1,
                    borderTopColor: "#E0E0E0",
                  }}
                >
                  <Text style={{ fontSize: 11, color: "#999" }}>
                    👁️ {roast.views_count} views
                  </Text>
                  <Text style={{ fontSize: 11, color: "#999" }}>
                    📝 Read full roast
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}
