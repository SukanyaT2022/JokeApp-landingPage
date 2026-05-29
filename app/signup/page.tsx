import SignupForm from "@/src/component/SignupForm";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#cfe4d5] px-5 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <SignupForm />
      </div>
    </div>
  );
}
