"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import districts from "@/data/districts.json";
import upazilas from "@/data/upazilas.json";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function EditDonationRequestPage() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState(null);
  const [districtId, setDistrictId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    apiFetch(`/api/donation-requests/${id}`)
      .then((data) => {
        setForm({
          recipientName: data.recipientName,
          recipientUpazila: data.recipientUpazila,
          hospitalName: data.hospitalName,
          addressLine: data.addressLine,
          bloodGroup: data.bloodGroup,
          donationDate: data.donationDate,
          donationTime: data.donationTime,
          requestMessage: data.requestMessage,
        });
        setDistrictId(districts.find((d) => d.name === data.recipientDistrict)?.id || "");
      })
      .catch((err) => setError(err.message));
  }, [id]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleDistrictChange(e) {
    setDistrictId(e.target.value);
    setForm((prev) => ({ ...prev, recipientUpazila: "" }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await apiFetch(`/api/donation-requests/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...form,
          recipientDistrict: districts.find((d) => d.id === districtId)?.name,
        }),
      });
      setSuccess("Donation request updated successfully");
      setTimeout(() => router.back(), 1200);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  if (!form) {
    return (
      <section className="glass rounded-box p-6 md:p-8 max-w-3xl">
        {error ? (
          <div className="alert alert-error">{error}</div>
        ) : (
          <div className="flex justify-center py-10">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        )}
      </section>
    );
  }

  const filteredUpazilas = upazilas.filter((u) => u.district_id === districtId);

  return (
    <section className="glass rounded-box p-6 md:p-8 max-w-3xl">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Edit <span className="text-primary">Donation Request</span>
      </h1>

      {error && <div className="alert alert-error text-sm mb-4">{error}</div>}
      {success && <div className="alert alert-success text-sm mb-4">{success}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="text-sm opacity-70">Recipient name</label>
          <input
            name="recipientName"
            value={form.recipientName}
            onChange={handleChange}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm opacity-70">Recipient district</label>
            <select
              className="select select-bordered w-full"
              value={districtId}
              onChange={handleDistrictChange}
              required
            >
              <option value="" disabled>Select district</option>
              {districts.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm opacity-70">Recipient upazila</label>
            <select
              name="recipientUpazila"
              className="select select-bordered w-full"
              value={form.recipientUpazila}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select upazila</option>
              {filteredUpazilas.map((u) => (
                <option key={u.id} value={u.name}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm opacity-70">Hospital name</label>
          <input
            name="hospitalName"
            value={form.hospitalName}
            onChange={handleChange}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="text-sm opacity-70">Full address line</label>
          <input
            name="addressLine"
            value={form.addressLine}
            onChange={handleChange}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="text-sm opacity-70">Blood group</label>
          <select
            name="bloodGroup"
            className="select select-bordered w-full"
            value={form.bloodGroup}
            onChange={handleChange}
            required
          >
            {bloodGroups.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm opacity-70">Donation date</label>
            <input
              name="donationDate"
              type="date"
              value={form.donationDate}
              onChange={handleChange}
              className="input input-bordered w-full"
              required
            />
          </div>
          <div>
            <label className="text-sm opacity-70">Donation time</label>
            <input
              name="donationTime"
              type="time"
              value={form.donationTime}
              onChange={handleChange}
              className="input input-bordered w-full"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-sm opacity-70">Request message</label>
          <textarea
            name="requestMessage"
            rows={4}
            value={form.requestMessage}
            onChange={handleChange}
            className="textarea textarea-bordered w-full"
            required
          />
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Updating..." : "Update donation request"}
          </button>
          <button type="button" onClick={() => router.back()} className="btn btn-outline" disabled={loading}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
