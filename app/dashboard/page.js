"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import RequestTable from "@/components/RequestTable";
import RequestChart from "@/components/RequestChart";

function StatCard({ title, value, icon }) {
  return (
    <div className="glass rounded-box p-5 flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-sm opacity-70">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
    </div>
  );
}

const usersIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-6.13a4 4 0 11-8 0 4 4 0 018 0zm6 2a3 3 0 11-6 0 3 3 0 016 0zM9 10a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const fundIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.66 0-3 .9-3 2s1.34 2 3 2 3 .9 3 2-1.34 2-3 2m0-8V6m0 12v-2m9-4a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const requestIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

export default function DashboardHome() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const isStaff = user?.role === "admin" || user?.role === "volunteer";

  const [requests, setRequests] = useState(null);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!user) return;
    try {
      if (isStaff) {
        setStats(await apiFetch("/api/stats"));
      } else {
        const result = await apiFetch("/api/donation-requests/my?page=1&limit=3");
        setRequests(result.items);
      }
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [user, isStaff]);

  useEffect(() => {
    load();
  }, [load]);

  if (!user) return null;

  return (
    <div className="flex flex-col gap-6">
      <section className="glass rounded-box p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold">
          Welcome, <span className="text-primary">{user.name}</span>
        </h1>
        <p className="mt-2 opacity-70">Thank you for being part of the HEMORA community.</p>
      </section>

      {error && <div className="alert alert-error text-sm">{error}</div>}

      {isStaff && stats && (
        <section className="grid gap-4 md:grid-cols-3">
          <StatCard title="Total users" value={stats.totalUsers} icon={usersIcon} />
          <StatCard title="Total funding" value={`$${stats.totalFunding}`} icon={fundIcon} />
          <StatCard title="Total donation requests" value={stats.totalRequests} icon={requestIcon} />
        </section>
      )}

      {isStaff && <RequestChart />}

      {!isStaff && requests && requests.length > 0 && (
        <section className="glass rounded-box p-6 md:p-8">
          <h2 className="text-xl font-bold mb-4">
            My recent <span className="text-primary">requests</span>
          </h2>
          <RequestTable requests={requests} onChanged={load} />
          <div className="mt-6">
            <Link href="/dashboard/my-donation-requests" className="btn btn-primary btn-sm">
              View my all requests
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
