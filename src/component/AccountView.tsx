"use client";

import { signOutUser } from "@/src/services/authService";
import { useAuth } from "@/src/hooks/useAuth";
import LoginForm from "@/src/component/LoginForm";

export default function AccountView() {
  const { user, loading, firebaseError } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[32rem] items-center justify-center bg-[#cfe4d5]">
        <p className="text-gray-600">Loading account...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[32rem] bg-[#cfe4d5] px-5 py-10">
        <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg">
          {firebaseError && (
            <p className="mb-4 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">
              {firebaseError}
            </p>
          )}
          <LoginForm />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[32rem] bg-[#cfe4d5] px-5 py-10">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900">Account</h2>
        <p className="mt-2 text-sm text-gray-600">Signed in as</p>
        <p className="mt-1 font-medium text-gray-900">{user.email}</p>

        <button
          type="button"
          onClick={() => void signOutUser()}
          className="mt-6 w-full rounded-xl bg-red-500 px-4 py-3 font-semibold text-white"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
