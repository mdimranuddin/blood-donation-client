"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import RequestTable from "@/components/RequestTable";

const filters = ["all", "pending", "inprogress", "done", "canceled"];

export default function MyDonationRequestsPage() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const query = new URLSearchParams({ page, limit: 5 });
      if (status !== "all") query.set("status", status);
      const result = await apiFetch(`/api/donation-requests/my?${query}`);
      setData(result);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [page, status]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <section className="glass rounded-box p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          My <span className="text-primary">Donation Requests</span>
        </h1>
        <select
          className="select select-bordered select-sm capitalize"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
        >
          {filters.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      {error && <div className="alert alert-error text-sm mb-4">{error}</div>}

      {!data ? (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : data.items.length === 0 ? (
        <div className="text-center py-10 opacity-70">
          <p>No donation requests found.</p>
          <Link href="/dashboard/create-donation-request" className="btn btn-primary btn-sm mt-4">
            Create a request
          </Link>
        </div>
      ) : (
        <>
          <RequestTable requests={data.items} onChanged={load} />

          {data.totalPages > 1 && (
            <div className="join mt-6 flex justify-center">
              {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`join-item btn btn-sm ${p === data.page ? "btn-primary" : ""}`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
