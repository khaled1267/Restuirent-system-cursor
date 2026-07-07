import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-full items-center justify-center p-6">
          <span className="loading loading-spinner loading-lg" />
        </main>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
