"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

const statusStyle = {
  pending: "badge-warning",
  inprogress: "badge-info",
  done: "badge-success",
  canceled: "badge-error",
};

function Info({ label, value }) {
  return (
    <div>
      <p className="text-sm opacity-60">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}

export default function DonationRequestDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [request, setRequest] = useState(null);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  const load = useCallback(async () => {
    try {
      const data = await apiFetch(`/api/donation-requests/${id}`);
      setRequest(data);
    } catch (err) {
      setError(err.message);
    }
  }, [id]);

  useEffect(() => {
    if (user) load();
  }, [user, load]);

  async function confirmDonation() {
    setBusy(true);
    setError("");
    try {
      await apiFetch(`/api/donation-requests/${id}/donate`, { method: "PATCH" });
      setOpen(false);
      setSuccess("Thank you! Your donation is confirmed.");
      await load();
    } catch (err) {
      setOpen(false);
      setError(err.message);
    }
    setBusy(false);
  }

  if (isPending || !user) {
    return (
      <main className="min-h-[60vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto w-full px-4 py-10">
      <Link href="/donation-requests" className="text-sm opacity-70 hover:opacity-100">
        &larr; Back to requests
      </Link>

      <section className="glass rounded-box p-6 md:p-8 mt-4">
        {error && <div className="alert alert-error text-sm mb-4">{error}</div>}
        {success && <div className="alert alert-success text-sm mb-4">{success}</div>}

        {!request ? (
          !error && (
            <div className="flex justify-center py-10">
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          )
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h1 className="text-2xl md:text-3xl font-bold">
                Blood <span className="text-primary">Request</span>
              </h1>
              <span className={`badge ${statusStyle[request.donationStatus]} capitalize`}>
                {request.donationStatus}
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Info label="Recipient name" value={request.recipientName} />
              <Info label="Blood group" value={request.bloodGroup} />
              <Info label="District" value={request.recipientDistrict} />
              <Info label="Upazila" value={request.recipientUpazila} />
              <Info label="Hospital" value={request.hospitalName} />
              <Info label="Address" value={request.addressLine} />
              <Info label="Donation date" value={request.donationDate} />
              <Info label="Donation time" value={request.donationTime} />
              <Info label="Requester" value={`${request.requesterName} (${request.requesterEmail})`} />
            </div>

            <div className="mt-5">
              <p className="text-sm opacity-60">Request message</p>
              <p className="mt-1 whitespace-pre-line">{request.requestMessage}</p>
            </div>

            {request.donationStatus === "pending" && (
              <button onClick={() => setOpen(true)} className="btn btn-primary mt-8">
                Donate
              </button>
            )}
          </>
        )}
      </section>

      {open && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Confirm your donation</h3>
            <div className="flex flex-col gap-3 mt-4">
              <div>
                <label className="text-sm opacity-70">Donor name</label>
                <input value={user.name} readOnly className="input input-bordered w-full" />
              </div>
              <div>
                <label className="text-sm opacity-70">Donor email</label>
                <input value={user.email} readOnly className="input input-bordered w-full" />
              </div>
            </div>
            <div className="modal-action">
              <button className="btn btn-outline" onClick={() => setOpen(false)} disabled={busy}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={confirmDonation} disabled={busy}>
                {busy ? "Confirming..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
