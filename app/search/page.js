"use client";

import { useState } from "react";
import districts from "@/data/districts.json";
import upazilas from "@/data/upazilas.json";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function DonorAvatar({ donor }) {
  const [failed, setFailed] = useState(false);

  if (!donor.image || failed) {
    return (
      <div className="w-14 h-14 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xl font-bold shrink-0">
        {donor.name?.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={donor.image}
      alt={donor.name}
      onError={() => setFailed(true)}
      className="w-14 h-14 rounded-full object-cover shrink-0"
    />
  );
}

export default function SearchPage() {
  const [districtId, setDistrictId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState(null);

  const filteredUpazilas = upazilas.filter((u) => u.district_id === districtId);

  async function handleSearch(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResults(null);

    const form = e.target;
    const query = new URLSearchParams({
      bloodGroup: form.bloodGroup.value,
      district: districts.find((d) => d.id === districtId)?.name || "",
      upazila: form.upazila.value,
    });

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/donors/search?${query}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Search failed");
      setResults(data.items);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <main className="relative overflow-hidden min-h-[calc(100vh-4rem)]">
      <div className="dots-bg absolute inset-0 opacity-60" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold">
            Search <span className="text-primary">donors</span>
          </h1>
          <p className="mt-3 opacity-70 max-w-2xl">
            Find active blood donors by blood group and area.
          </p>
        </div>

        <form onSubmit={handleSearch} className="glass rounded-box p-5 grid gap-4 md:grid-cols-4 items-end">
          <div>
            <label className="text-sm opacity-70">Blood group</label>
            <select name="bloodGroup" className="select select-bordered w-full" defaultValue="" required>
              <option value="" disabled>Select</option>
              {bloodGroups.map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm opacity-70">District</label>
            <select
              className="select select-bordered w-full"
              value={districtId}
              onChange={(e) => setDistrictId(e.target.value)}
              required
            >
              <option value="" disabled>Select</option>
              {districts.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm opacity-70">Upazila</label>
            <select name="upazila" className="select select-bordered w-full" defaultValue="" key={districtId} required>
              <option value="" disabled>Select</option>
              {filteredUpazilas.map((u) => (
                <option key={u.id} value={u.name}>{u.name}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <div className="alert alert-error text-sm mt-6">{error}</div>}

        {loading && (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        )}

        {results && results.length === 0 && (
          <div className="glass rounded-box p-10 text-center mt-6">
            <p className="text-lg font-medium">No donors found</p>
            <p className="mt-2 opacity-70">Try a nearby upazila or a different blood group.</p>
          </div>
        )}

        {results && results.length > 0 && (
          <>
            <p className="mt-6 mb-3 text-sm opacity-70">{results.length} donor(s) found</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((d) => (
                <div key={d._id} className="glass rounded-box p-5 flex flex-col h-full">
                  <div className="flex items-center gap-4">
                    <DonorAvatar donor={d} />
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{d.name}</p>
                      <span className="badge badge-primary mt-1">{d.bloodGroup}</span>
                    </div>
                  </div>
                  <div className="mt-4 text-sm space-y-1 flex-1">
                    <p>
                      <span className="opacity-60">Location: </span>
                      {d.upazila}, {d.district}
                    </p>
                    <p className="break-all">
                      <span className="opacity-60">Email: </span>
                      {d.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
