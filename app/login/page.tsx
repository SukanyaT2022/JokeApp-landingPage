"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

import LoginForm from "@/src/component/LoginForm";

function LoginPageContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#cfe4d5] px-5 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <LoginForm initialEmail={email} />
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#cfe4d5]">
          Loading...
        </div>
      }
    >
      <LoginPageContent />
    </Suspense>
  );
}
