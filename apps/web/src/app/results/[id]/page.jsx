import { useState, useEffect } from "react";
import { Flame, Share2, Home, Copy, Check } from "lucide-react";

export default function ResultsPage({ params }) {
  const { id } = params;
  const [roast, setRoast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchRoast = async () => {
      try {
        const res = await fetch(`/api/roasts/get?id=${id}`);
        if (!res.ok) throw new Error("Failed to load roast");
        const data = await res.json();
        setRoast(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load your roast");
      } finally {
        setLoading(false);
      }
    };
    fetchRoast();
  }, [id]);

  const handleShare = () => {
    const text = `Just got roasted by RoastMySaaS 🔥 "${roast.roast_text.substring(0, 80)}..." Check out the fixes!`;
    const url = `${typeof window !== "undefined" ? window.location.origin : ""}/results/${roast.id}`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}&hashtags=RoastMySaaS,SaaS`;
    window.open(twitterUrl, "_blank");
  };

  const handleCopyLink = () => {
    const url = `${typeof window !== "undefined" ? window.location.href : ""}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <Flame
            className="animate-bounce text-[#FF6B35] mx-auto mb-4"
            size={48}
          />
          <p className="text-gray-600 dark:text-gray-400">
            Generating your roast...
          </p>
        </div>
      </div>
    );
  }

  if (error || !roast) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">
            {error || "Roast not found"}
          </p>
          <a
            href="/upload"
            className="px-6 py-3 rounded-xl bg-[#FF6B35] text-white font-bold inline-block"
          >
            Try another roast
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header Navigation */}
        <div className="flex items-center justify-between mb-12">
          <a
            href="/"
            className="flex items-center gap-2 text-[#FF6B35] hover:text-[#E55A24] font-semibold"
          >
            <Home size={20} />
            Home
          </a>
          <h1 className="text-2xl font-bold text-black dark:text-white">
            Your Roast Results
          </h1>
          <div className="w-20" />
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* The Roast */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 dark:from-[#1A1A1A] dark:to-[#0A0A0A] border-2 border-[#FF6B35] border-opacity-30">
            <div className="flex items-start gap-3 mb-4">
              <Flame className="text-[#FF6B35] flex-shrink-0 mt-1" size={24} />
              <h2 className="text-2xl font-bold text-black dark:text-white">
                The Roast
              </h2>
            </div>
            <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
              {roast.roast_text}
            </p>
          </div>

          {/* The Fix-It Plan */}
          <div className="p-8 rounded-2xl bg-blue-50 dark:bg-[#0A0A1A] border border-blue-200 dark:border-[#1A1A3A]">
            <div className="flex items-start gap-3 mb-6">
              <Flame
                className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1"
                size={24}
              />
              <h2 className="text-2xl font-bold text-black dark:text-white">
                Fix-It Plan
              </h2>
            </div>
            <div className="prose dark:prose-invert max-w-none">
              <div className="space-y-3 text-gray-800 dark:text-gray-200">
                {roast.fixes.split("\n").map(
                  (fix, idx) =>
                    fix.trim() && (
                      <p key={idx} className="flex gap-3">
                        <span className="text-blue-600 dark:text-blue-400 font-bold flex-shrink-0">
                          ✓
                        </span>
                        <span>{fix.trim()}</span>
                      </p>
                    ),
                )}
              </div>
            </div>
          </div>

          {/* Share Section */}
          <div className="space-y-4 p-8 rounded-2xl bg-gray-50 dark:bg-[#1A1A1A] border border-[#E0E0E0] dark:border-[#404040]">
            <h3 className="text-lg font-bold text-black dark:text-white">
              Share Your Roast
            </h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1DA1F2] hover:bg-[#1a91da] text-white font-semibold transition-colors"
              >
                <Share2 size={20} />
                Share on X
              </button>
              <button
                onClick={handleCopyLink}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-200 dark:bg-[#262626] text-black dark:text-white font-semibold hover:bg-gray-300 dark:hover:bg-[#333333] transition-colors"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
            </div>
          </div>

          {/* Next Steps */}
          <div className="p-8 rounded-2xl bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800">
            <h3 className="text-lg font-bold text-green-900 dark:text-green-200 mb-4">
              What's Next?
            </h3>
            <ul className="space-y-2 text-green-900 dark:text-green-200">
              <li className="flex gap-2">
                <span>→</span>
                <span>
                  Implement the fixes one by one and A/B test them with real
                  users
                </span>
              </li>
              <li className="flex gap-2">
                <span>→</span>
                <span>
                  Track conversion metrics before and after each change
                </span>
              </li>
              <li className="flex gap-2">
                <span>→</span>
                <span>
                  Come back and roast again to see if you've improved!
                </span>
              </li>
            </ul>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="/upload"
              className="flex-1 px-6 py-4 rounded-xl bg-[#FF6B35] hover:bg-[#E55A24] text-white font-bold text-center transition-colors flex items-center justify-center gap-2"
            >
              <Flame size={20} />
              Roast Another Page
            </a>
            <a
              href="/gallery"
              className="flex-1 px-6 py-4 rounded-xl border-2 border-[#FF6B35] text-[#FF6B35] hover:bg-orange-50 dark:hover:bg-[#1A1A1A] font-bold text-center transition-colors flex items-center justify-center gap-2"
            >
              <Share2 size={20} />
              See Gallery
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
