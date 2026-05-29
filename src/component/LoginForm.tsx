"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { signInWithEmail } from "@/src/services/authService";

type LoginFormProps = {
  initialEmail?: string;
  redirectTo?: string;
};

export default function LoginForm({
  initialEmail = "",
  redirectTo = "/",
}: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();

    if (!email || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setErrorMessage("Invalid email format");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      await signInWithEmail(email, password);
      router.push(redirectTo);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Login failed.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={(event) => void handleLogin(event)} className="space-y-5">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Welcome Back</h2>
        <p className="mt-1 text-gray-500">Login to your account</p>
      </div>

      <div>
        <label htmlFor="email" className="text-xs text-gray-500">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className="mt-1 w-full rounded-xl bg-gray-100 px-4 py-3 text-gray-900 outline-none ring-blue-500 focus:ring-2"
        />
      </div>

      <div>
        <label htmlFor="password" className="text-xs text-gray-500">
          Password
        </label>
        <div className="mt-1 flex items-center rounded-xl bg-gray-100 px-4 py-3">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            className="w-full bg-transparent text-gray-900 outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="text-sm text-gray-500"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {errorMessage && (
        <p className="text-sm text-red-600">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <Link
        href="/signup"
        className="block w-full rounded-xl bg-blue-600 px-4 py-3 text-center font-semibold text-white"
      >
        Sign Up
      </Link>
    </form>
  );
}
