"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function PublicDonationRequestsPage() {
  const [data, setData] = useState(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    setData(null);
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/public?page=${page}&limit=9`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load requests");
        return res.json();
      })
      .then((result) => {
        setData(result);
        setError("");
      })
      .catch((err) => setError(err.message));
  }, [page]);

  return (
    <main className="relative overflow-hidden min-h-[calc(100vh-4rem)]">
      <div className="dots-bg absolute inset-0 opacity-60" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        <div className="mb-10">
          <h1 className="text-3xl md:text-5xl font-bold">
            Blood <span className="text-primary">donation requests</span>
          </h1>
          <p className="mt-3 opacity-70 max-w-2xl">
            These people need blood right now. If your blood group matches, you can help.
          </p>
        </div>

        {error && <div className="alert alert-error text-sm mb-6">{error}</div>}

        {!data && !error ? (
          <div className="flex justify-center py-20">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : data && data.items.length === 0 ? (
          <div className="glass rounded-box p-10 text-center">
            <p className="text-lg font-medium">No pending requests right now</p>
            <p className="mt-2 opacity-70">That is good news. Please check again later.</p>
          </div>
        ) : (
          data && (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.items.map((r) => (
                  <div key={r._id} className="glass rounded-box p-5 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-semibold">{r.recipientName}</h2>
                      <span className="badge badge-primary badge-lg">{r.bloodGroup}</span>
                    </div>

                    <dl className="mt-4 space-y-2 text-sm flex-1">
                      <div className="flex justify-between gap-3">
                        <dt className="opacity-60">Location</dt>
                        <dd className="text-right">{r.recipientUpazila}, {r.recipientDistrict}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="opacity-60">Date</dt>
                        <dd>{r.donationDate}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="opacity-60">Time</dt>
                        <dd>{r.donationTime}</dd>
                      </div>
                    </dl>

                    <Link href={`/donation-requests/${r._id}`} className="btn btn-primary btn-sm mt-5 w-full">
                      View
                    </Link>
                  </div>
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="join mt-10 flex justify-center">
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
          )
        )}
      </div>
    </main>
  );
}
