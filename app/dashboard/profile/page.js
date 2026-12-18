"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import districts from "@/data/districts.json";
import upazilas from "@/data/upazilas.json";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function ProfilePage() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    district: "",
    upazila: "",
  });
  const [avatarFile, setAvatarFile] = useState(null);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        bloodGroup: user.bloodGroup || "",
        district: user.district || "",
        upazila: user.upazila || "",
      });
    }
  }, [user]);

  if (!user) return null;

  const districtId = districts.find((d) => d.name === form.district)?.id;
  const filteredUpazilas = upazilas.filter((u) => u.district_id === districtId);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => {
      if (name === "district") return { ...prev, district: value, upazila: "" };
      return { ...prev, [name]: value };
    });
  }

  function handleCancel() {
    setForm({
      name: user.name || "",
      bloodGroup: user.bloodGroup || "",
      district: user.district || "",
      upazila: user.upazila || "",
    });
    setAvatarFile(null);
    setMessage({ type: "", text: "" });
    setEditing(false);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      let image = user.image;

      if (avatarFile) {
        const imgData = new FormData();
        imgData.append("image", avatarFile);
        const imgRes = await fetch(
          `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
          { method: "POST", body: imgData }
        );
        const imgJson = await imgRes.json();
        if (!imgJson.success) {
          setMessage({ type: "error", text: "Avatar upload failed. Try another image." });
          setSaving(false);
          return;
        }
        image = imgJson.data.url;
      }

      const { error } = await authClient.updateUser({
        name: form.name,
        image,
        bloodGroup: form.bloodGroup,
        district: form.district,
        upazila: form.upazila,
      });

      if (error) {
        setMessage({ type: "error", text: error.message || "Update failed" });
        setSaving(false);
        return;
      }

      setAvatarFile(null);
      setEditing(false);
      setMessage({ type: "success", text: "Profile updated successfully" });
    } catch (err) {
      setMessage({ type: "error", text: "Something went wrong. Please try again." });
    }
    setSaving(false);
  }

  return (
    <section className="glass rounded-box p-6 md:p-8 max-w-3xl">
      <div className="flex items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          My <span className="text-primary">Profile</span>
        </h1>
        {!editing && (
          <button type="button" onClick={() => setEditing(true)} className="btn btn-primary btn-sm">
            Edit
          </button>
        )}
      </div>

      {message.text && (
        <div className={`alert ${message.type === "success" ? "alert-success" : "alert-error"} text-sm mb-4`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSave} className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="avatar">
            <div className="w-20 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
              <img src={user.image || "https://placehold.co/80x80?text=U"} alt={user.name} />
            </div>
          </div>
          {editing && (
            <input
              type="file"
              accept="image/*"
              className="file-input file-input-bordered file-input-sm w-full max-w-xs"
              onChange={(e) => setAvatarFile(e.target.files[0] || null)}
            />
          )}
        </div>

        <div>
          <label className="text-sm opacity-70">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={!editing}
            className="input input-bordered w-full"
            required
          />
        </div>

        <div>
          <label className="text-sm opacity-70">Email</label>
          <input value={user.email} disabled className="input input-bordered w-full" readOnly />
        </div>

        <div>
          <label className="text-sm opacity-70">Blood group</label>
          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
            disabled={!editing}
            className="select select-bordered w-full"
            required
          >
            <option value="" disabled>Select blood group</option>
            {bloodGroups.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm opacity-70">District</label>
            <select
              name="district"
              value={form.district}
              onChange={handleChange}
              disabled={!editing}
              className="select select-bordered w-full"
              required
            >
              <option value="" disabled>Select district</option>
              {districts.map((d) => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm opacity-70">Upazila</label>
            <select
              name="upazila"
              value={form.upazila}
              onChange={handleChange}
              disabled={!editing}
              className="select select-bordered w-full"
              required
            >
              <option value="" disabled>Select upazila</option>
              {filteredUpazilas.map((u) => (
                <option key={u.id} value={u.name}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>

        {editing && (
          <div className="flex gap-3">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-outline" disabled={saving}>
              Cancel
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
