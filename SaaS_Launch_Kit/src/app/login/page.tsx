import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-zinc-50">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-zinc-900 mb-2 text-center">
          Welcome back
        </h1>
        <p className="text-zinc-500 mb-8 text-center">
          Sign in with a magic link sent to your email.
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
