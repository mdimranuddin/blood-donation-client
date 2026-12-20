"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import RequestTable from "@/components/RequestTable";

const filters = ["all", "pending", "inprogress", "done", "canceled"];

export default function AllBloodDonationRequestPage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const isAdmin = user?.role === "admin";

  const [data, setData] = useState(null);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!user) return;
    try {
      const query = new URLSearchParams({ page, limit: 5 });
      if (status !== "all") query.set("status", status);
      const result = await apiFetch(`/api/donation-requests?${query}`);
      setData(result);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [user, page, status]);

  useEffect(() => {
    load();
  }, [load]);

  if (!user) return null;

  return (
    <section className="glass rounded-box p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          All blood <span className="text-primary">donation requests</span>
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
        <p className="text-center py-10 opacity-70">No donation requests found.</p>
      ) : (
        <>
          <RequestTable
            requests={data.items}
            canEdit={isAdmin}
            canView={isAdmin}
            canChangeStatus={true}
            onChanged={load}
          />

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
