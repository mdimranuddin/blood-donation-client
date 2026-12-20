"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import districts from "@/data/districts.json";
import upazilas from "@/data/upazilas.json";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function RegisterPage() {
  const router = useRouter();
  const [districtId, setDistrictId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const filteredUpazilas = upazilas.filter((u) => u.district_id === districtId);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const bloodGroup = form.bloodGroup.value;
    const upazila = form.upazila.value;
    const password = form.password.value;
    const confirmPassword = form.confirm_password.value;
    const avatarFile = form.avatar.files[0];
    const district = districts.find((d) => d.id === districtId)?.name;

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      let imageUrl = "";
      try {
        const imgData = new FormData();
        imgData.append("image", avatarFile);
        const imgRes = await fetch(
          `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
          { method: "POST", body: imgData }
        );
        const imgJson = await imgRes.json();
        if (imgJson.success) imageUrl = imgJson.data.url;
      } catch (uploadError) {
        imageUrl = "";
      }

      const { error: signUpError } = await authClient.signUp.email({
        name,
        email,
        password,
        image: imageUrl,
        bloodGroup,
        district,
        upazila,
      });

      if (signUpError) {
        setError(signUpError.message || "Registration failed");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card bg-base-100 w-full max-w-lg shadow-xl">
        <form onSubmit={handleSubmit} className="card-body gap-3">
          <h1 className="text-3xl font-bold text-primary">Join as a Donor</h1>
          <p className="text-sm opacity-70">Create your account to save lives.</p>

          {error && <div className="alert alert-error text-sm">{error}</div>}

          <input name="name" type="text" placeholder="Full name" className="input input-bordered w-full" required />
          <input name="email" type="email" placeholder="Email" className="input input-bordered w-full" required />

          <div>
            <label className="text-sm opacity-70">Avatar</label>
            <input name="avatar" type="file" accept="image/*" className="file-input file-input-bordered w-full" required />
          </div>

          <select name="bloodGroup" className="select select-bordered w-full" defaultValue="" required>
            <option value="" disabled>Select blood group</option>
            {bloodGroups.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>

          <select
            name="district"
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

          <select name="upazila" className="select select-bordered w-full" defaultValue="" required key={districtId}>
            <option value="" disabled>Select upazila</option>
            {filteredUpazilas.map((u) => (
              <option key={u.id} value={u.name}>{u.name}</option>
            ))}
          </select>

          <input name="password" type="password" placeholder="Password" className="input input-bordered w-full" required />
          <input name="confirm_password" type="password" placeholder="Confirm password" className="input input-bordered w-full" required />

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="text-sm text-center">
            Already have an account?{" "}
            <Link href="/login" className="link link-primary">Login</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
