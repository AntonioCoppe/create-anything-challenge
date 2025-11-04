import { useState } from "react";
import useAuth from "@/utils/useAuth";
import { ArrowRight } from "lucide-react";

export default function SignUpPage() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const { signUpWithCredentials } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email || !password) {
      setError("Email and password are required");
      setLoading(false);
      return;
    }

    try {
      await signUpWithCredentials({
        email,
        password,
        name: name || email.split("@")[0],
        callbackUrl: "/upload",
        redirect: true,
      });
    } catch (err) {
      console.error(err);
      setError("Failed to create account. Email may already be in use.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white dark:bg-[#121212] p-4">
      <form noValidate onSubmit={onSubmit} className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-2">
            Join the Roast
          </h1>
          <p className="text-[#666666] dark:text-[#B0B0B0]">
            Create an account to get started
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-2">
              Name (optional)
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl border border-[#E0E0E0] dark:border-[#404040] bg-white dark:bg-[#1A1A1A] text-black dark:text-white placeholder-[#999999] focus:outline-none focus:border-[#FF6B35] dark:focus:border-[#FF6B35] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-xl border border-[#E0E0E0] dark:border-[#404040] bg-white dark:bg-[#1A1A1A] text-black dark:text-white placeholder-[#999999] focus:outline-none focus:border-[#FF6B35] dark:focus:border-[#FF6B35] transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black dark:text-white mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full px-4 py-3 rounded-xl border border-[#E0E0E0] dark:border-[#404040] bg-white dark:bg-[#1A1A1A] text-black dark:text-white placeholder-[#999999] focus:outline-none focus:border-[#FF6B35] dark:focus:border-[#FF6B35] transition-colors"
            />
          </div>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-200 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full px-4 py-3 rounded-xl bg-[#FF6B35] hover:bg-[#E55A24] text-white font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? "Creating account..." : "Sign Up"}
          {!loading && <ArrowRight size={18} />}
        </button>

        <p className="text-center text-sm text-[#666666] dark:text-[#B0B0B0] mt-6">
          Already have an account?{" "}
          <a
            href="/account/signin"
            className="text-[#FF6B35] hover:text-[#E55A24] font-semibold"
          >
            Sign in
          </a>
        </p>
      </form>
    </div>
  );
}
