"use client";

import { authClient } from "@/lib/auth-client";

export default function DashboardHome() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <section className="glass rounded-box p-6 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold">
        Welcome, <span className="text-primary">{user?.name}</span>
      </h1>
      <p className="mt-2 opacity-70">Thank you for being part of the LifeDrop community.</p>
    </section>
  );
}
