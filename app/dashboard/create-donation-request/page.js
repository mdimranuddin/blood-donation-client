"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";
import districts from "@/data/districts.json";
import upazilas from "@/data/upazilas.json";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function CreateDonationRequestPage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [districtId, setDistrictId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [formKey, setFormKey] = useState(0);

  if (!user) return null;

  if (user.status === "blocked") {
    return (
      <section className="glass rounded-box p-6 md:p-8 max-w-3xl">
        <div className="alert alert-error">
          Your account is blocked. You cannot create donation requests.
        </div>
      </section>
    );
  }

  const filteredUpazilas = upazilas.filter((u) => u.district_id === districtId);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setLoading(true);

    const form = e.target;
    const body = {
      recipientName: form.recipientName.value,
      recipientDistrict: districts.find((d) => d.id === districtId)?.name,
      recipientUpazila: form.recipientUpazila.value,
      hospitalName: form.hospitalName.value,
      addressLine: form.addressLine.value,
      bloodGroup: form.bloodGroup.value,
      donationDate: form.donationDate.value,
      donationTime: form.donationTime.value,
      requestMessage: form.requestMessage.value,
    };

    try {
      await apiFetch("/api/donation-requests", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setMessage({ type: "success", text: "Donation request created successfully" });
      setDistrictId("");
      setFormKey((k) => k + 1);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    }
    setLoading(false);
  }

  return (
    <section className="glass rounded-box p-6 md:p-8 max-w-3xl">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Create <span className="text-primary">Donation Request</span>
      </h1>

      {message.text && (
        <div className={`alert ${message.type === "success" ? "alert-success" : "alert-error"} text-sm mb-4`}>
          {message.text}
        </div>
      )}

      <form key={formKey} onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm opacity-70">Requester name</label>
            <input value={user.name} readOnly className="input input-bordered w-full" />
          </div>
          <div>
            <label className="text-sm opacity-70">Requester email</label>
            <input value={user.email} readOnly className="input input-bordered w-full" />
          </div>
        </div>

        <div>
          <label className="text-sm opacity-70">Recipient name</label>
          <input name="recipientName" className="input input-bordered w-full" required />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm opacity-70">Recipient district</label>
            <select
              className="select select-bordered w-full"
              value={districtId}
              onChange={(e) => setDistrictId(e.target.value)}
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
              defaultValue=""
              key={districtId}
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
            placeholder="e.g. Dhaka Medical College Hospital"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="text-sm opacity-70">Full address line</label>
          <input
            name="addressLine"
            placeholder="e.g. Zahir Raihan Rd, Dhaka"
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="text-sm opacity-70">Blood group</label>
          <select name="bloodGroup" className="select select-bordered w-full" defaultValue="" required>
            <option value="" disabled>Select blood group</option>
            {bloodGroups.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm opacity-70">Donation date</label>
            <input name="donationDate" type="date" className="input input-bordered w-full" required />
          </div>
          <div>
            <label className="text-sm opacity-70">Donation time</label>
            <input name="donationTime" type="time" className="input input-bordered w-full" required />
          </div>
        </div>

        <div>
          <label className="text-sm opacity-70">Request message</label>
          <textarea
            name="requestMessage"
            rows={4}
            placeholder="Why do you need blood? Explain in detail."
            className="textarea textarea-bordered w-full"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Sending..." : "Request"}
        </button>
      </form>
    </section>
  );
}
