"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = e.target;
    const { error: signInError } = await authClient.signIn.email({
      email: form.email.value,
      password: form.password.value,
    });

    if (signInError) {
      setError(signInError.message || "Invalid email or password");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] relative flex items-center justify-center p-4 overflow-hidden">
      <div className="dots-bg absolute inset-0" />
      <div className="glow-bg absolute inset-0" />

      <div className="card glass w-full max-w-md shadow-xl relative z-10">
        <form onSubmit={handleSubmit} className="card-body gap-3">
          <h1 className="text-3xl font-bold">
            Welcome <span className="text-primary">back</span>
          </h1>
          <p className="text-sm opacity-70">Login to continue saving lives.</p>

          {error && <div className="alert alert-error text-sm">{error}</div>}

          <input name="email" type="email" placeholder="Email" className="input input-bordered w-full" required />
          <input name="password" type="password" placeholder="Password" className="input input-bordered w-full" required />

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-sm text-center">
            New here?{" "}
            <Link href="/register" className="link link-primary">Create an account</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
