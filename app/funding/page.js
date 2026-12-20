"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

function FundingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const confirmedRef = useRef(false);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  const load = useCallback(async () => {
    try {
      const result = await apiFetch(`/api/funding?page=${page}&limit=8`);
      setData(result);
    } catch (err) {
      setError(err.message);
    }
  }, [page]);

  useEffect(() => {
    if (user) load();
  }, [user, load]);

  useEffect(() => {
    if (!user) return;

    const sessionId = searchParams.get("session_id");
    const canceled = searchParams.get("canceled");

    if (canceled) {
      setError("Payment was canceled. No money was taken.");
      router.replace("/funding");
      return;
    }

    if (sessionId && !confirmedRef.current) {
      confirmedRef.current = true;
      apiFetch("/api/funding/confirm", {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      })
        .then((result) => {
          setMessage(result.message);
          load();
        })
        .catch((err) => setError(err.message))
        .finally(() => router.replace("/funding"));
    }
  }, [user, searchParams, router, load]);

  async function startPayment(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await apiFetch("/api/funding/checkout", {
        method: "POST",
        body: JSON.stringify({ amount: Number(amount) }),
      });
      window.location.href = result.url;
    } catch (err) {
      setError(err.message);
      setBusy(false);
      setOpen(false);
    }
  }

  if (isPending || !user) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto w-full px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">
            Our <span className="text-primary">funding</span>
          </h1>
          <p className="mt-1 opacity-70">Every contribution helps us reach more patients.</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn btn-primary">
          Give fund
        </button>
      </div>

      {error && <div className="alert alert-error text-sm mb-4">{error}</div>}
      {message && <div className="alert alert-success text-sm mb-4">{message}</div>}

      <section className="glass rounded-box p-4 md:p-6">
        {!data ? (
          <div className="flex justify-center py-10">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : data.items.length === 0 ? (
          <p className="text-center py-10 opacity-70">No funding yet. Be the first to give.</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((f) => (
                    <tr key={f._id}>
                      <td className="font-medium">{f.name}</td>
                      <td>${f.amount}</td>
                      <td>{new Date(f.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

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

      {open && (
        <div className="modal modal-open">
          <form onSubmit={startPayment} className="modal-box">
            <h3 className="font-bold text-lg">Give fund</h3>
            <p className="text-sm opacity-70 mt-1">Enter the amount in US dollars.</p>
            <input
              type="number"
              min="1"
              max="10000"
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 10"
              className="input input-bordered w-full mt-4"
              required
            />
            <div className="modal-action">
              <button type="button" className="btn btn-outline" onClick={() => setOpen(false)} disabled={busy}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={busy}>
                {busy ? "Redirecting..." : "Pay with Stripe"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

export default function FundingPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-[60vh] flex items-center justify-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </main>
      }
    >
      <FundingContent />
    </Suspense>
  );
}
