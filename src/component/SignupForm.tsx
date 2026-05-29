"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { signUpWithEmail } from "@/src/services/authService";

type SignupFormProps = {
  redirectTo?: string;
};

export default function SignupForm({ redirectTo = "/login" }: SignupFormProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp(event: React.FormEvent) {
    event.preventDefault();

    if (!email || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      await signUpWithEmail(email, password);
      router.push(`${redirectTo}?email=${encodeURIComponent(email)}`);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Sign up failed.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={(event) => void handleSignUp(event)} className="space-y-5">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Create Account</h2>
        <p className="mt-1 text-gray-500">Sign up to get started</p>
      </div>

      <input
        type="text"
        value={firstName}
        onChange={(event) => setFirstName(event.target.value)}
        placeholder="First name"
        className="w-full rounded-xl bg-gray-100 px-4 py-3 text-gray-900 outline-none ring-green-500 focus:ring-2"
      />

      <input
        type="text"
        value={lastName}
        onChange={(event) => setLastName(event.target.value)}
        placeholder="Last name"
        className="w-full rounded-xl bg-gray-100 px-4 py-3 text-gray-900 outline-none ring-green-500 focus:ring-2"
      />

      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
        className="w-full rounded-xl bg-gray-100 px-4 py-3 text-gray-900 outline-none ring-green-500 focus:ring-2"
      />

      <div className="flex items-center rounded-xl bg-gray-100 px-4 py-3">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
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

      {errorMessage && (
        <p className="text-sm text-red-600">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-green-600 px-4 py-3 font-semibold text-white disabled:opacity-60"
      >
        {loading ? "Creating account..." : "Sign Up"}
      </button>

      <p className="text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-blue-600">
          Login
        </Link>
      </p>
    </form>
  );
}
