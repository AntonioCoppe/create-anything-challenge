import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Upload, ChevronLeft, Loader } from "lucide-react-native";
import { useAuth } from "@/utils/auth/useAuth";
import { useRouter } from "expo-router";
import useUser from "@/utils/auth/useUser";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import StatusBar from "expo-status-bar";
import { Image } from "expo-image";

export default function UploadScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { isAuthenticated, isReady } = useAuth();
  const { data: user } = useUser();
  const [url, setUrl] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isPublic, setIsPublic] = useState(false);
  const [anonymizedName, setAnonymizedName] = useState("");

  if (!isReady || !isAuthenticated) {
    return (
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <StatusBar style="dark" />
      </View>
    );
  }

  const canRoast =
    user?.subscription_tier === "pro" || (user?.monthly_roasts_used || 0) < 1;

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setScreenshot(result.assets[0]);
    }
  };

  const handleSubmit = async () => {
    if (!url && !screenshot) {
      setError("Please enter a URL or upload a screenshot");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      let pageContent = null;
      let screenshotUrl = null;

      // Fetch page content if URL provided
      if (url) {
        try {
          const response = await fetch(
            `/api/fetch-page?url=${encodeURIComponent(url)}`,
          );
          if (response.ok) {
            const data = await response.json();
            pageContent = data.content;
          }
        } catch (err) {
          console.error("Error fetching page:", err);
        }
      }

      if (screenshot) {
        screenshotUrl = screenshot.uri;
      }

      // Get AI roast
      const aiRes = await fetch("/api/ai/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_url: url || null,
          screenshot_url: screenshotUrl || null,
          page_content: pageContent || null,
        }),
      });

      if (!aiRes.ok) {
        throw new Error("Failed to generate roast");
      }

      const { roast_text, fixes } = await aiRes.json();

      // Save roast
      const saveRes = await fetch("/api/roasts/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_url: url || null,
          screenshot_url: screenshotUrl || null,
          page_content: pageContent || null,
          roast_text,
          fixes,
          is_public: isPublic,
          anonymized_name: isPublic
            ? anonymizedName || "Anonymous Founder"
            : null,
        }),
      });

      if (!saveRes.ok) {
        throw new Error("Failed to save roast");
      }

      const roast = await saveRes.json();
      router.push(`/result/${roast.id}`);
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.message || "Failed to roast your SaaS");
      setLoading(false);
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
          Upload Your Page
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
          {!canRoast && (
            <View
              style={{
                backgroundColor: "#FFF4E6",
                borderWidth: 1,
                borderColor: "#FFD9C7",
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 12,
                marginBottom: 16,
              }}
            >
              <Text
                style={{ color: "#C65C0B", fontSize: 14, fontWeight: "600" }}
              >
                Free tier limit reached
              </Text>
              <Text style={{ color: "#C65C0B", fontSize: 13, marginTop: 4 }}>
                You get 1 roast per month. Upgrade to Pro for unlimited.
              </Text>
            </View>
          )}

          {error && (
            <View
              style={{
                backgroundColor: "#FEE2E2",
                borderWidth: 1,
                borderColor: "#FCA5A5",
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 12,
                marginBottom: 16,
              }}
            >
              <Text style={{ color: "#7F1D1D", fontSize: 14 }}>{error}</Text>
            </View>
          )}

          {/* URL Input */}
          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#000",
                marginBottom: 8,
              }}
            >
              Landing Page URL
            </Text>
            <TextInput
              value={url}
              onChangeText={setUrl}
              placeholder="https://example.com"
              placeholderTextColor="#999"
              editable={!loading && canRoast}
              style={{
                borderWidth: 1,
                borderColor: "#E0E0E0",
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 12,
                fontSize: 14,
                color: "#000",
              }}
            />
            <Text style={{ fontSize: 12, color: "#666", marginTop: 8 }}>
              Or upload a screenshot below
            </Text>
          </View>

          {/* Screenshot Upload */}
          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: 14,
                fontWeight: "600",
                color: "#000",
                marginBottom: 8,
              }}
            >
              Or Upload a Screenshot
            </Text>
            {screenshot ? (
              <View>
                <Image
                  source={{ uri: screenshot.uri }}
                  style={{
                    width: "100%",
                    height: 200,
                    borderRadius: 12,
                    marginBottom: 12,
                  }}
                />
                <TouchableOpacity
                  onPress={handlePickImage}
                  disabled={loading || !canRoast}
                  style={{
                    paddingVertical: 12,
                    alignItems: "center",
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: "#E0E0E0",
                  }}
                >
                  <Text style={{ color: "#666", fontSize: 14 }}>
                    Change screenshot
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                onPress={handlePickImage}
                disabled={loading || !canRoast}
                style={{
                  borderWidth: 2,
                  borderStyle: "dashed",
                  borderColor: "#FFD9C7",
                  borderRadius: 12,
                  paddingVertical: 32,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Upload size={32} color="#FF6B35" />
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: "#000",
                    marginTop: 8,
                  }}
                >
                  Tap to upload
                </Text>
                <Text style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
                  or screenshot
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Public Option */}
          <View
            style={{
              backgroundColor: "#f9fafb",
              borderWidth: 1,
              borderColor: "#E0E0E0",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 12,
              marginBottom: 20,
            }}
          >
            <TouchableOpacity
              onPress={() => setIsPublic(!isPublic)}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderWidth: 2,
                  borderColor: isPublic ? "#FF6B35" : "#E0E0E0",
                  borderRadius: 4,
                  backgroundColor: isPublic ? "#FF6B35" : "transparent",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {isPublic && (
                  <Text style={{ color: "white", fontWeight: "bold" }}>✓</Text>
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#000",
                  }}
                >
                  Share in public gallery
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: "#666",
                    marginTop: 4,
                  }}
                >
                  Let others learn from your roast (anonymously)
                </Text>
              </View>
            </TouchableOpacity>

            {isPublic && (
              <View style={{ marginTop: 12 }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "600",
                    color: "#000",
                    marginBottom: 6,
                  }}
                >
                  Anonymous name (optional)
                </Text>
                <TextInput
                  value={anonymizedName}
                  onChangeText={setAnonymizedName}
                  placeholder="e.g., Ambitious Founder"
                  placeholderTextColor="#999"
                  editable={!loading && canRoast}
                  style={{
                    borderWidth: 1,
                    borderColor: "#E0E0E0",
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    paddingVertical: 8,
                    fontSize: 13,
                    color: "#000",
                  }}
                />
              </View>
            )}
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={loading || !canRoast}
            style={{
              backgroundColor: loading || !canRoast ? "#FFB88A" : "#FF6B35",
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: "center",
              flexDirection: "row",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {loading && <Loader size={20} color="white" />}
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "600",
              }}
            >
              {loading ? "Generating roast..." : "Roast Me"}
            </Text>
          </TouchableOpacity>

          {/* Usage Info */}
          <View
            style={{
              backgroundColor: "#F3F4F6",
              borderWidth: 1,
              borderColor: "#E0E0E0",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 12,
              marginTop: 16,
            }}
          >
            <Text style={{ fontSize: 13, fontWeight: "600", color: "#000" }}>
              Usage: {user?.monthly_roasts_used || 0} of{" "}
              {user?.subscription_tier === "pro" ? "∞" : "1"} roasts this month
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
