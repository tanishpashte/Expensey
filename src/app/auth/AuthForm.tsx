"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { registerUser } from "./actions";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);

    if (isLogin) {
      const res = await signIn("credentials", {
        email: formData.get("email"),
        password: formData.get("password"),
        redirect: false,
        callbackUrl: "/",
      });
      if (res?.error) setError("Invalid email or password");
      else if (res?.ok) window.location.href = "/";
      
    } else {
      const res = await registerUser(formData);
      if (res.success) {
        setIsLogin(true); 
        toast.success("Account Created! Please Sign In");
      } else {
        setError(res.error || "Failed to create account");
      }
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md bg-zinc-900 p-8 rounded-3xl border border-zinc-800 shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-2">
        {isLogin ? "Welcome Back" : "Create Account"}
      </h2>
      <p className="text-zinc-500 mb-8">
        {isLogin
          ? "Sign in to manage your finances"
          : "Join us to start tracking expenses"}
      </p>

      {/* Google Login Button */}
      <button
        onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
        className="w-full flex items-center justify-center gap-3 bg-white text-black font-bold py-3 rounded-xl hover:bg-zinc-200 transition mb-6"
      >
        <FcGoogle size={20} />
        Continue with Google
      </button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-zinc-800"></span>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-zinc-900 px-2 text-zinc-500">Or email</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="email"
          type="email"
          placeholder="email@example.com"
          required
          className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none"
        />
        <input
          name="password"
          type="password"
          placeholder="••••••••"
          required
          className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none"
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Processing..." : isLogin ? "Sign In" : "Sign Up"}
        </button>
      </form>

      <p className="text-center text-zinc-500 mt-6 text-sm">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-blue-500 font-semibold hover:underline"
        >
          {isLogin ? "Create one" : "Sign in"}
        </button>
      </p>
    </div>
  );
}
