"use client";

import { useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

const statusStyle = {
  pending: "badge-warning",
  inprogress: "badge-info",
  done: "badge-success",
  canceled: "badge-error",
};

export default function RequestTable({ requests, canEdit = true, canChangeStatus = true, canView = true, onChanged }) {
  const [deleteId, setDeleteId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function changeStatus(id, status) {
    setError("");
    try {
      await apiFetch(`/api/donation-requests/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      onChanged();
    } catch (err) {
      setError(err.message);
    }
  }

  async function confirmDelete() {
    setBusy(true);
    setError("");
    try {
      await apiFetch(`/api/donation-requests/${deleteId}`, { method: "DELETE" });
      setDeleteId(null);
      onChanged();
    } catch (err) {
      setError(err.message);
      setDeleteId(null);
    }
    setBusy(false);
  }

  return (
    <>
      {error && <div className="alert alert-error text-sm mb-4">{error}</div>}

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Recipient</th>
              <th>Location</th>
              <th>Date</th>
              <th>Time</th>
              <th>Blood</th>
              <th>Status</th>
              <th>Donor</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r._id}>
                <td className="font-medium">{r.recipientName}</td>
                <td>{r.recipientUpazila}, {r.recipientDistrict}</td>
                <td>{r.donationDate}</td>
                <td>{r.donationTime}</td>
                <td><span className="badge badge-primary badge-outline">{r.bloodGroup}</span></td>
                <td>
                  <span className={`badge ${statusStyle[r.donationStatus]} capitalize`}>
                    {r.donationStatus}
                  </span>
                </td>
                <td className="text-sm">
                  {r.donationStatus === "inprogress" && r.donor ? (
                    <div>
                      <p>{r.donor.name}</p>
                      <p className="opacity-60">{r.donor.email}</p>
                    </div>
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  <div className="flex flex-wrap gap-1">
                    {canChangeStatus && r.donationStatus === "inprogress" && (
                      <>
                        <button onClick={() => changeStatus(r._id, "done")} className="btn btn-success btn-xs">
                          Done
                        </button>
                        <button onClick={() => changeStatus(r._id, "canceled")} className="btn btn-error btn-xs">
                          Cancel
                        </button>
                      </>
                    )}
                    {canEdit && (
                      <>
                        <Link href={`/dashboard/edit-donation-request/${r._id}`} className="btn btn-outline btn-xs">
                          Edit
                        </Link>
                        <button onClick={() => setDeleteId(r._id)} className="btn btn-outline btn-error btn-xs">
                          Delete
                        </button>
                      </>
                    )}
                    {canView && (
                      <Link href={`/donation-requests/${r._id}`} className="btn btn-primary btn-xs">
                        View
                      </Link>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteId && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Delete this request?</h3>
            <p className="py-3 opacity-70">This action cannot be undone.</p>
            <div className="modal-action">
              <button className="btn btn-outline" onClick={() => setDeleteId(null)} disabled={busy}>
                Cancel
              </button>
              <button className="btn btn-error" onClick={confirmDelete} disabled={busy}>
                {busy ? "Deleting..." : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
