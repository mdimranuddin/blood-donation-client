"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

const tabs = [
  { key: "daily", label: "Daily", note: "Last 14 days" },
  { key: "weekly", label: "Weekly", note: "Last 8 weeks" },
  { key: "monthly", label: "Monthly", note: "Last 6 months" },
];

export default function RequestChart() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("daily");
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/api/stats/charts")
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  const active = tabs.find((t) => t.key === tab);
  const points = data ? data[tab] : [];
  const max = Math.max(1, ...points.map((p) => p.count));
  const total = points.reduce((sum, p) => sum + p.count, 0);

  return (
    <section className="glass rounded-box p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-xl font-bold">
            Donation <span className="text-primary">requests</span>
          </h2>
          <p className="text-sm opacity-60">
            {active.note}
            {data && ` · ${total} request(s)`}
          </p>
        </div>
        <div className="join">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`join-item btn btn-sm ${tab === t.key ? "btn-primary" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {error && <div className="alert alert-error text-sm">{error}</div>}

      {!data && !error && (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      )}

      {data && (
        <div className="overflow-x-auto">
          <div className="flex items-end gap-2 h-56 min-w-[420px]">
            {points.map((p) => (
              <div key={p.label} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                <span className="text-xs opacity-70">{p.count}</span>
                <div
                  className="w-full max-w-10 rounded-t-md bg-primary transition-all"
                  style={{ height: `${Math.max((p.count / max) * 100, p.count > 0 ? 6 : 2)}%`, opacity: p.count > 0 ? 1 : 0.25 }}
                  title={`${p.label}: ${p.count}`}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-2 min-w-[420px]">
            {points.map((p) => (
              <span key={p.label} className="flex-1 text-center text-[10px] opacity-60 whitespace-nowrap">
                {p.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
