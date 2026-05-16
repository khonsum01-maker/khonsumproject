"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async () => {
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") login();
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white flex items-center justify-center p-6">
      <div className="glass rounded-3xl p-10 w-full max-w-md">
        <h1 className="text-4xl font-black tracking-[0.2em] uppercase mb-2 gold-accent">
          KHONSUM
        </h1>
        <p className="text-neutral-500 mb-10 text-sm">Admin access only</p>

        <div className="space-y-4">
          <input
            className="w-full bg-neutral-900 rounded-xl p-4 outline-none focus:ring-1 focus:ring-white/20 transition-all"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <input
            type="password"
            className="w-full bg-neutral-900 rounded-xl p-4 outline-none focus:ring-1 focus:ring-white/20 transition-all"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            onClick={login}
            disabled={loading}
            className="w-full bg-white text-black py-4 rounded-xl font-semibold hover:bg-neutral-200 transition-all disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </div>
    </main>
  );
}
