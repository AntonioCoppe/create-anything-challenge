import { useState } from "react";
import { Upload, ArrowRight, Loader } from "lucide-react";
import useUser from "@/utils/useUser";

export default function UploadPage() {
  const { data: user, loading: userLoading } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [url, setUrl] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const [isPublic, setIsPublic] = useState(false);
  const [anonymizedName, setAnonymizedName] = useState("");

  if (userLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center">
        <Loader className="animate-spin text-[#FF6B35]" size={32} />
      </div>
    );
  }

  if (!user) {
    if (typeof window !== "undefined") {
      window.location.href = "/account/signin?callbackUrl=/upload";
    }
    return null;
  }

  // Check roast limits
  const canRoast =
    user.subscription_tier === "pro" || (user.monthly_roasts_used || 0) < 1;

  const handleScreenshotChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setScreenshotPreview(event.target?.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!url && !screenshot) {
      setError("Please enter a URL or upload a screenshot");
      setLoading(false);
      return;
    }

    try {
      let pageContent = null;
      let screenshotUrl = null;

      // If URL provided, fetch basic page content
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
          console.error("Error fetching page content:", err);
        }
      }

      // If screenshot provided, upload it
      if (screenshot) {
        const formData = new FormData();
        formData.append("file", screenshot);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          screenshotUrl = uploadData.url;
        }
      }

      // Get AI roast and fixes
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

      // Save roast to database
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

      // Redirect to results
      if (typeof window !== "undefined") {
        window.location.href = `/results/${roast.id}`;
      }
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.message || "Failed to roast your SaaS. Try again!");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
            Upload Your Page
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {canRoast
              ? "Share a URL or screenshot and watch our AI roast it"
              : "You've reached your monthly roast limit. Upgrade to Pro for unlimited roasts!"}
          </p>
        </div>

        {!canRoast && (
          <div className="mb-8 p-4 rounded-xl bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800">
            <p className="text-orange-900 dark:text-orange-200">
              <strong>Free tier limit reached.</strong> You get 1 roast per
              month. Upgrade to Pro for unlimited.
            </p>
            <a
              href="/pricing"
              className="text-orange-700 dark:text-orange-300 font-semibold hover:underline"
            >
              View pricing →
            </a>
          </div>
        )}

        {error && (
          <div className="mb-8 p-4 rounded-xl bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800">
            <p className="text-red-700 dark:text-red-200">{error}</p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className={`space-y-8 ${!canRoast ? "opacity-50 pointer-events-none" : ""}`}
        >
          {/* URL Input */}
          <div>
            <label className="block text-sm font-semibold text-black dark:text-white mb-3">
              Landing Page URL
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-4 py-3 rounded-xl border border-[#E0E0E0] dark:border-[#404040] bg-white dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 focus:outline-none focus:border-[#FF6B35] transition-colors"
              disabled={loading}
            />
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Or upload a screenshot below
            </p>
          </div>

          {/* Screenshot Upload */}
          <div>
            <label className="block text-sm font-semibold text-black dark:text-white mb-3">
              Or Upload a Screenshot
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleScreenshotChange}
                className="hidden"
                id="screenshot-input"
                disabled={loading}
              />
              <label
                htmlFor="screenshot-input"
                className="block w-full p-8 border-2 border-dashed border-[#FF6B35] border-opacity-30 rounded-xl text-center cursor-pointer hover:border-opacity-50 transition-colors"
              >
                {screenshotPreview ? (
                  <div className="space-y-4">
                    <img
                      src={screenshotPreview}
                      alt="Screenshot preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Click to change screenshot
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload
                      className="mx-auto text-[#FF6B35] opacity-70"
                      size={32}
                    />
                    <p className="font-semibold text-black dark:text-white">
                      Drop your screenshot here
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      or click to browse
                    </p>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Public Option */}
          <div className="space-y-4 p-6 rounded-xl bg-gray-50 dark:bg-[#1A1A1A] border border-[#E0E0E0] dark:border-[#404040]">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="mt-1"
                disabled={loading}
              />
              <div>
                <p className="font-semibold text-black dark:text-white">
                  Share in the public gallery
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Let other founders learn from your roast (anonymously)
                </p>
              </div>
            </label>

            {isPublic && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Anonymous name (optional)
                </label>
                <input
                  type="text"
                  value={anonymizedName}
                  onChange={(e) => setAnonymizedName(e.target.value)}
                  placeholder="e.g., Ambitious Founder"
                  className="w-full px-4 py-2 rounded-lg border border-[#E0E0E0] dark:border-[#404040] bg-white dark:bg-[#0A0A0A] text-black dark:text-white placeholder-gray-500 focus:outline-none focus:border-[#FF6B35] transition-colors"
                  disabled={loading}
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !canRoast}
            className="w-full px-6 py-4 rounded-xl bg-[#FF6B35] hover:bg-[#E55A24] text-white font-bold text-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader className="animate-spin" size={20} />
                Generating roast...
              </>
            ) : (
              <>
                Roast Me
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>

        {/* Usage Info */}
        <div className="mt-12 p-6 rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
          <p className="text-blue-900 dark:text-blue-200">
            <strong>Usage:</strong> {user.monthly_roasts_used || 0} of{" "}
            {user.subscription_tier === "pro" ? "∞" : "1"} roasts this month
          </p>
          {user.subscription_tier !== "pro" && (
            <p className="text-blue-800 dark:text-blue-300 text-sm mt-2">
              Monthly limit resets on the 1st of each month.{" "}
              <a href="/pricing" className="font-semibold hover:underline">
                Upgrade to Pro
              </a>{" "}
              for unlimited roasts.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
