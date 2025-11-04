import { useState } from "react";
import { Flame, Sparkles, Share2, Moon, Sun } from "lucide-react";
import useUser from "@/utils/useUser";

export default function HomePage() {
  const { data: user, loading } = useUser();
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors ${isDark ? "bg-[#121212]" : "bg-white"}`}
    >
      {/* Header */}
      <header
        className={`sticky top-0 z-50 border-b transition-colors ${isDark ? "bg-[#1A1A1A] border-[#404040]" : "bg-white border-[#E0E0E0]"}`}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="text-[#FF6B35]" size={28} />
            <span
              className="text-xl font-bold"
              style={{ color: isDark ? "white" : "black" }}
            >
              RoastMySaaS
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              style={{ backgroundColor: isDark ? "#262626" : "#f3f4f6" }}
              className="p-2 rounded-lg transition-colors"
            >
              {isDark ? (
                <Sun size={20} className="text-yellow-400" />
              ) : (
                <Moon size={20} className="text-gray-700" />
              )}
            </button>

            {loading ? (
              <div
                className="w-24 h-10 rounded-lg animate-pulse"
                style={{ backgroundColor: isDark ? "#262626" : "#e5e7eb" }}
              />
            ) : user ? (
              <div className="flex items-center gap-3">
                <span
                  className="text-sm hidden sm:block"
                  style={{ color: isDark ? "#d1d5db" : "#374151" }}
                >
                  {user.name || user.email}
                </span>
                <a
                  href="/account/logout"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-[#FF6B35] transition-colors hover:opacity-80"
                  style={{ backgroundColor: isDark ? "#262626" : "#fef3c7" }}
                >
                  Sign out
                </a>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <a
                  href="/account/signin"
                  className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  style={{
                    color: isDark ? "white" : "#374151",
                    backgroundColor: isDark ? "#262626" : "#f3f4f6",
                  }}
                >
                  Sign in
                </a>
                <a
                  href="/account/signup"
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#FF6B35] text-white hover:opacity-90 transition-opacity"
                >
                  Sign up
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        style={{
          background: isDark
            ? "#121212"
            : "linear-gradient(to bottom, white, #fff7ed)",
        }}
        className="py-20 md:py-32 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF6B35] border-opacity-30 mb-6"
            style={{ backgroundColor: isDark ? "#1A1A1A" : "#fff7ed" }}
          >
            <Flame size={16} className="text-[#FF6B35]" />
            <span className="text-sm font-semibold text-[#FF6B35]">
              Hot Takes Only
            </span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            style={{ color: isDark ? "white" : "black" }}
          >
            Roast My SaaS
            <br />
            <span className="text-[#FF6B35]">Get Honest AI Feedback</span>
          </h1>

          <p
            className="text-xl mb-8 max-w-2xl mx-auto"
            style={{ color: isDark ? "#d1d5db" : "#374151" }}
          >
            Upload your landing page URL or screenshot. Our AI will roast it
            like a snarky VC at demo day, then drop an actionable fix-it plan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            {user ? (
              <a
                href="/upload"
                className="px-8 py-4 rounded-xl bg-[#FF6B35] hover:bg-[#E55A24] text-white font-bold text-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <Flame size={20} />
                Start Roasting
              </a>
            ) : (
              <>
                <a
                  href="/account/signup"
                  className="px-8 py-4 rounded-xl bg-[#FF6B35] hover:bg-[#E55A24] text-white font-bold text-lg transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Flame size={20} />
                  Get Started Free
                </a>
                <a
                  href="/gallery"
                  className="px-8 py-4 rounded-xl border-2 border-[#FF6B35] text-[#FF6B35] font-bold text-lg transition-colors inline-flex items-center justify-center gap-2 hover:opacity-80"
                  style={{ backgroundColor: isDark ? "#1A1A1A" : "#fff7ed" }}
                >
                  <Share2 size={20} />
                  See Recent Roasts
                </a>
              </>
            )}
          </div>

          {/* Features Preview */}
          <div className="grid md:grid-cols-3 gap-6">
            <div
              className="p-6 rounded-2xl border"
              style={{
                backgroundColor: isDark ? "#1A1A1A" : "white",
                borderColor: isDark ? "#404040" : "#e5e7eb",
              }}
            >
              <div className="flex justify-center mb-4">
                <Flame className="text-[#FF6B35]" size={32} />
              </div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: isDark ? "white" : "black" }}
              >
                Surgical Roasts
              </h3>
              <p style={{ color: isDark ? "#9ca3af" : "#4b5563" }}>
                Funny but useful AI feedback that cuts to the core issues
              </p>
            </div>

            <div
              className="p-6 rounded-2xl border"
              style={{
                backgroundColor: isDark ? "#1A1A1A" : "white",
                borderColor: isDark ? "#404040" : "#e5e7eb",
              }}
            >
              <div className="flex justify-center mb-4">
                <Sparkles className="text-[#FF6B35]" size={32} />
              </div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: isDark ? "white" : "black" }}
              >
                Fix-It Plans
              </h3>
              <p style={{ color: isDark ? "#9ca3af" : "#4b5563" }}>
                Actionable tweaks with data-backed suggestions to improve
                conversion
              </p>
            </div>

            <div
              className="p-6 rounded-2xl border"
              style={{
                backgroundColor: isDark ? "#1A1A1A" : "white",
                borderColor: isDark ? "#404040" : "#e5e7eb",
              }}
            >
              <div className="flex justify-center mb-4">
                <Share2 className="text-[#FF6B35]" size={32} />
              </div>
              <h3
                className="font-bold text-lg mb-2"
                style={{ color: isDark ? "white" : "black" }}
              >
                Share & Learn
              </h3>
              <p style={{ color: isDark ? "#9ca3af" : "#4b5563" }}>
                Opt-in to share your roast publicly and learn from others
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        style={{ backgroundColor: isDark ? "#1A1A1A" : "#f9fafb" }}
        className="py-20 px-4"
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl font-bold text-center mb-12"
            style={{ color: isDark ? "white" : "black" }}
          >
            Simple Pricing
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free Plan */}
            <div
              className="p-8 rounded-2xl border-2 border-[#FF6B35] border-opacity-30"
              style={{ backgroundColor: isDark ? "#0A0A0A" : "white" }}
            >
              <h3
                className="text-2xl font-bold mb-2"
                style={{ color: isDark ? "white" : "black" }}
              >
                Free
              </h3>
              <p
                className="mb-6"
                style={{ color: isDark ? "#9ca3af" : "#4b5563" }}
              >
                Get started with a taste
              </p>
              <div className="mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{ color: isDark ? "white" : "black" }}
                >
                  $0
                </span>
                <span style={{ color: isDark ? "#9ca3af" : "#4b5563" }}>
                  /month
                </span>
              </div>
              <ul
                className="space-y-3"
                style={{ color: isDark ? "#d1d5db" : "#374151" }}
              >
                <li className="flex items-start gap-2">
                  <Flame
                    size={18}
                    className="text-[#FF6B35] mt-0.5 flex-shrink-0"
                  />
                  1 roast per month
                </li>
                <li className="flex items-start gap-2">
                  <Flame
                    size={18}
                    className="text-[#FF6B35] mt-0.5 flex-shrink-0"
                  />
                  AI-powered roasts
                </li>
                <li className="flex items-start gap-2">
                  <Flame
                    size={18}
                    className="text-[#FF6B35] mt-0.5 flex-shrink-0"
                  />
                  Basic fix-it plans
                </li>
              </ul>
            </div>

            {/* Pro Plan */}
            <div
              className="p-8 rounded-2xl border-2 border-[#FF6B35]"
              style={{ backgroundColor: isDark ? "#1A1A1A" : "white" }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className="text-2xl font-bold"
                  style={{ color: isDark ? "white" : "black" }}
                >
                  Pro
                </h3>
                <span className="px-3 py-1 bg-[#FF6B35] text-white text-xs font-bold rounded-full">
                  POPULAR
                </span>
              </div>
              <p
                className="mb-6"
                style={{ color: isDark ? "#9ca3af" : "#4b5563" }}
              >
                Unlimited roasting power
              </p>
              <div className="mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{ color: isDark ? "white" : "black" }}
                >
                  $9
                </span>
                <span style={{ color: isDark ? "#9ca3af" : "#4b5563" }}>
                  /month
                </span>
              </div>
              <ul
                className="space-y-3 mb-8"
                style={{ color: isDark ? "#d1d5db" : "#374151" }}
              >
                <li className="flex items-start gap-2">
                  <Flame
                    size={18}
                    className="text-[#FF6B35] mt-0.5 flex-shrink-0"
                  />
                  Unlimited roasts
                </li>
                <li className="flex items-start gap-2">
                  <Flame
                    size={18}
                    className="text-[#FF6B35] mt-0.5 flex-shrink-0"
                  />
                  Fix My Funnel (deeper audits)
                </li>
                <li className="flex items-start gap-2">
                  <Flame
                    size={18}
                    className="text-[#FF6B35] mt-0.5 flex-shrink-0"
                  />
                  Priority roasts
                </li>
              </ul>
              {user ? (
                <button className="w-full px-4 py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55A24] text-white font-bold transition-colors">
                  Upgrade to Pro
                </button>
              ) : (
                <a
                  href="/account/signup"
                  className="block w-full px-4 py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55A24] text-white font-bold transition-colors text-center"
                >
                  Get Started
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: isDark ? "#0A0A0A" : "black",
          borderColor: isDark ? "#404040" : "#1f2937",
        }}
        className="border-t text-white py-12 px-4"
      >
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>
            &copy; 2025 Roast My SaaS. All rights reserved. Made with 🔥 for
            indie founders.
          </p>
        </div>
      </footer>
    </div>
  );
}
