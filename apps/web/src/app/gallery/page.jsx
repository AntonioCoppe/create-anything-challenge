import { useState, useEffect } from "react";
import { Flame, Heart, Eye, Share2, Loader } from "lucide-react";

export default function GalleryPage() {
  const [roasts, setRoasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("recent");

  useEffect(() => {
    const fetchRoasts = async () => {
      try {
        const type = sortBy === "recent" ? "public" : "top";
        const res = await fetch(`/api/roasts/list?type=${type}&limit=30`);
        if (!res.ok) throw new Error("Failed to load roasts");
        const data = await res.json();
        setRoasts(data);
      } catch (err) {
        console.error("Error fetching roasts:", err);
        setRoasts([]);
      } finally {
        setLoading(false);
      }
    };
    setLoading(true);
    fetchRoasts();
  }, [sortBy]);

  const handleShare = (roast) => {
    const text = `Check out this roast on RoastMySaaS 🔥 "${roast.roast_text.substring(0, 80)}..."`;
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/results/${roast.id}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}&hashtags=RoastMySaaS`;
    window.open(twitterUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      {/* Header */}
      <div className="bg-gradient-to-b from-orange-50 to-white dark:from-[#1A1A1A] dark:to-[#121212] py-12 px-4 border-b border-[#E0E0E0] dark:border-[#404040]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-black dark:text-white">
                Roast Gallery
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Learn from real SaaS landing pages getting roasted
              </p>
            </div>
            <Flame className="text-[#FF6B35]" size={40} />
          </div>

          {/* Sort Options */}
          <div className="flex gap-3">
            <button
              onClick={() => setSortBy("recent")}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                sortBy === "recent"
                  ? "bg-[#FF6B35] text-white"
                  : "bg-gray-200 dark:bg-[#262626] text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-[#333333]"
              }`}
            >
              Recent Roasts
            </button>
            <button
              onClick={() => setSortBy("top")}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                sortBy === "top"
                  ? "bg-[#FF6B35] text-white"
                  : "bg-gray-200 dark:bg-[#262626] text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-[#333333]"
              }`}
            >
              Top Roasts
            </button>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader className="animate-spin text-[#FF6B35]" size={32} />
            </div>
          ) : roasts.length === 0 ? (
            <div className="text-center py-20">
              <Flame
                className="mx-auto text-[#FF6B35] opacity-30 mb-4"
                size={48}
              />
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No roasts yet. Be the first to share!
              </p>
              <a
                href="/upload"
                className="mt-6 px-6 py-3 rounded-xl bg-[#FF6B35] text-white font-bold inline-block"
              >
                Upload & Share
              </a>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {roasts.map((roast) => (
                <a
                  key={roast.id}
                  href={`/results/${roast.id}`}
                  className="group p-6 rounded-2xl bg-white dark:bg-[#1A1A1A] border border-[#E0E0E0] dark:border-[#404040] hover:border-[#FF6B35] dark:hover:border-[#FF6B35] transition-all hover:shadow-lg dark:hover:shadow-none"
                >
                  {/* Roast Preview */}
                  <div className="mb-4 p-4 rounded-xl bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800">
                    <div className="flex items-start gap-2 mb-3">
                      <Flame
                        className="text-[#FF6B35] flex-shrink-0 mt-0.5"
                        size={16}
                      />
                      <p className="text-sm font-semibold text-orange-900 dark:text-orange-200">
                        The Roast
                      </p>
                    </div>
                    <p className="text-sm text-orange-800 dark:text-orange-300 line-clamp-3">
                      {roast.roast_text}
                    </p>
                  </div>

                  {/* Author & Stats */}
                  <div className="space-y-3 border-t border-[#E0E0E0] dark:border-[#404040] pt-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <strong>By:</strong>{" "}
                      {roast.anonymized_name || "Anonymous"}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Heart
                          size={16}
                          className={
                            roast.likes_count > 0 ? "text-[#FF6B35]" : ""
                          }
                        />
                        <span>{roast.likes_count}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye size={16} />
                        <span>{roast.views_count}</span>
                      </div>
                    </div>

                    {/* Share Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleShare(roast);
                      }}
                      className="w-full mt-4 px-3 py-2 rounded-lg bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-gray-300 font-semibold hover:bg-gray-200 dark:hover:bg-[#333333] transition-colors flex items-center justify-center gap-2"
                    >
                      <Share2 size={16} />
                      Share
                    </button>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
