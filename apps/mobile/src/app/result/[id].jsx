import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Heart, Share2 } from "lucide-react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import StatusBar from "expo-status-bar";
import React, { useState } from "react";

export default function ResultScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [liked, setLiked] = useState(false);

  const { data: roast, isLoading } = useQuery({
    queryKey: ["roast", id],
    queryFn: async () => {
      const res = await fetch(`/api/roasts/get?id=${id}`);
      if (!res.ok) throw new Error("Failed to fetch roast");
      return res.json();
    },
    enabled: !!id,
  });

  const handleShare = () => {
    // Simple share via copy to clipboard functionality
    if (roast?.id) {
      alert("Share this roast: Check out this amazing roast on Roast My SaaS!");
    }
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
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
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
          }}
        >
          Roast
        </Text>
        <TouchableOpacity onPress={handleShare} style={{ padding: 8 }}>
          <Share2 size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ActivityIndicator size="large" color="#FF6B35" />
        </View>
      ) : !roast ? (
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
            Roast not found
          </Text>
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingVertical: 20,
            paddingBottom: insets.bottom + 20,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Metadata */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 20,
              paddingBottom: 12,
              borderBottomWidth: 1,
              borderBottomColor: "#E0E0E0",
            }}
          >
            <View>
              <Text style={{ fontSize: 12, color: "#999", marginBottom: 4 }}>
                {roast.anonymized_name || "Anonymous"}
              </Text>
              <Text style={{ fontSize: 11, color: "#CCC" }}>
                {new Date(roast.created_at).toLocaleDateString()}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setLiked(!liked)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                paddingHorizontal: 12,
                paddingVertical: 6,
                backgroundColor: liked ? "#FFE6E0" : "#f9fafb",
                borderRadius: 8,
              }}
            >
              <Heart
                size={16}
                color={liked ? "#FF6B35" : "#CCC"}
                fill={liked ? "#FF6B35" : "none"}
              />
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "600",
                  color: liked ? "#FF6B35" : "#999",
                }}
              >
                {roast.likes_count + (liked ? 1 : 0)}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Roast Section */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: "#FF6B35",
                marginBottom: 8,
                textTransform: "uppercase",
              }}
            >
              The Roast 🔥
            </Text>
            <Text
              style={{
                fontSize: 14,
                lineHeight: 22,
                color: "#333",
              }}
            >
              {roast.roast_text}
            </Text>
          </View>

          {/* Fixes Section */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: "#FF6B35",
                marginBottom: 8,
                textTransform: "uppercase",
              }}
            >
              Fix-It Plan ✨
            </Text>
            <Text
              style={{
                fontSize: 14,
                lineHeight: 22,
                color: "#333",
              }}
            >
              {roast.fixes}
            </Text>
          </View>

          {/* Stats */}
          <View
            style={{
              backgroundColor: "#f9fafb",
              borderWidth: 1,
              borderColor: "#E0E0E0",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 12,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
              }}
            >
              <View style={{ alignItems: "center" }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: "#FF6B35",
                    marginBottom: 4,
                  }}
                >
                  {roast.views_count}
                </Text>
                <Text style={{ fontSize: 11, color: "#666" }}>Views</Text>
              </View>
              <View
                style={{
                  width: 1,
                  backgroundColor: "#E0E0E0",
                }}
              />
              <View style={{ alignItems: "center" }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: "#FF6B35",
                    marginBottom: 4,
                  }}
                >
                  {roast.likes_count}
                </Text>
                <Text style={{ fontSize: 11, color: "#666" }}>Likes</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}
