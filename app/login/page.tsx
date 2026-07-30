"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    router.push("/");
  }

  return (
    <main
  className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
  style={{
    backgroundImage:
      "url('/images/watermark-removed-Gemini_Generated_Image_odhbejodhbejodhb.png')",
  }}
>
    <div className="absolute inset-0 bg-black/40"></div>
      <form
  onSubmit={handleLogin}
  className="relative z-10 w-full max-w-md space-y-4 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-10"
>
        <h1 className="text-4xl font-bold text-center text-skyblue">
  PlanVoyage
</h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full rounded-xl border border-white/30 bg-white/10 p-3 text-white placeholder:text-gray-300 outline-none focus:border-blue-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full rounded-xl border border-white/30 bg-white/10 p-3 text-white placeholder:text-gray-300 outline-none focus:border-blue-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="flex justify-end">
          <Link
            href="/forgot-password"
            className="text-sm text-blue-200 hover:text-white hover:underline transition"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:scale-105"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-gray-200">
          Don't have an account?{" "}
          <Link
            href="/signup"
            className="text-blue-200 hover:text-white transition"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </main>
  );
}