import SignupForm from "@/components/features/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-950">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md dark:bg-gray-900">
        <h1 className="text-3xl font-bold text-center">Join BharatConnect</h1>
        <SignupForm />
      </div>
    </div>
  );
}