"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Show error from NextAuth (e.g., ?error=CredentialsSignin)
  const urlError = searchParams.get("error");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    if (res?.error) {
      setError(res.error === "CredentialsSignin" ? "Invalid email or password." : res.error);
    } else if (res?.ok) {
      router.replace("/");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 relative py-12">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-900/60 via-black/60 to-gray-900/80 dark:from-blue-900/80 dark:via-black/90 dark:to-gray-900/90" />
      <main className="relative z-10 w-full max-w-md mx-auto p-8 rounded-2xl shadow-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800 flex flex-col items-center">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-blue-700 dark:text-blue-400 text-center">Sign In to Creative Universe</h2>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            autoComplete="email"
            required
            className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            className="px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-blue-700 dark:bg-blue-600 text-white font-bold text-lg hover:bg-blue-800 dark:hover:bg-blue-700 transition-colors shadow-md disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Sign In"}
          </button>
        </form>
        {(error || urlError) && (
          <div className="text-red-600 mt-4 text-center font-semibold">
            {error || (urlError === "CredentialsSignin" ? "Invalid email or password." : urlError)}
          </div>
        )}
        <div className="mt-8 w-full flex flex-col gap-2 text-center text-gray-700 dark:text-gray-300">
          <span>
            Don&apos;t have an account?{' '}
            <a href="/signup" className="text-blue-700 dark:text-blue-400 font-bold hover:underline">Sign up</a>
          </span>
          <a href="/reset-password" className="text-blue-700 dark:text-blue-400 font-bold hover:underline">Forgot password?</a>
        </div>
      </main>
    </div>
  );
} 