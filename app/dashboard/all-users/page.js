"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

const filters = ["all", "active", "blocked"];

function UserAvatar({ user }) {
  const [failed, setFailed] = useState(false);

  if (!user.image || failed) {
    return (
      <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
        {user.name?.charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={user.image}
      alt={user.name}
      onError={() => setFailed(true)}
      className="w-10 h-10 rounded-full object-cover"
    />
  );
}

export default function AllUsersPage() {
  const { data: session } = authClient.useSession();
  const me = session?.user;

  const [data, setData] = useState(null);
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      const query = new URLSearchParams({ page, limit: 8 });
      if (status !== "all") query.set("status", status);
      const result = await apiFetch(`/api/users?${query}`);
      setData(result);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [page, status]);

  useEffect(() => {
    load();
  }, [load]);

  async function changeStatus(email, newStatus) {
    setError("");
    setMessage("");
    try {
      const result = await apiFetch("/api/users/status", {
        method: "PATCH",
        body: JSON.stringify({ email, status: newStatus }),
      });
      setMessage(result.message);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeRole(email, role) {
    setError("");
    setMessage("");
    try {
      const result = await apiFetch("/api/users/role", {
        method: "PATCH",
        body: JSON.stringify({ email, role }),
      });
      setMessage(result.message);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  function closeMenu() {
    if (document.activeElement) document.activeElement.blur();
  }

  return (
    <section className="glass rounded-box p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          All <span className="text-primary">Users</span>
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
      {message && <div className="alert alert-success text-sm mb-4">{message}</div>}

      {!data ? (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      ) : data.items.length === 0 ? (
        <p className="text-center py-10 opacity-70">No users found.</p>
      ) : (
        <>
          <div className="overflow-x-auto pb-32">
            <table className="table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((u) => {
                  const isMe = u.email === me?.email;
                  const userStatus = u.status || "active";
                  const userRole = u.role || "donor";

                  return (
                    <tr key={u._id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <UserAvatar user={u} />
                          <span className="font-medium">{u.name}</span>
                        </div>
                      </td>
                      <td className="text-sm">{u.email}</td>
                      <td>
                        <span className="badge badge-outline capitalize">{userRole}</span>
                      </td>
                      <td>
                        <span className={`badge capitalize ${userStatus === "active" ? "badge-success" : "badge-error"}`}>
                          {userStatus}
                        </span>
                      </td>
                      <td className="text-right">
                        {isMe ? (
                          <span className="text-xs opacity-50">You</span>
                        ) : (
                          <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-sm btn-square" aria-label="Actions">
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <circle cx="12" cy="5" r="1.8" />
                                <circle cx="12" cy="12" r="1.8" />
                                <circle cx="12" cy="19" r="1.8" />
                              </svg>
                            </div>
                            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-200 rounded-box z-10 w-48 p-2 shadow text-left">
                              {userStatus === "active" ? (
                                <li>
                                  <button onClick={() => { closeMenu(); changeStatus(u.email, "blocked"); }}>
                                    Block
                                  </button>
                                </li>
                              ) : (
                                <li>
                                  <button onClick={() => { closeMenu(); changeStatus(u.email, "active"); }}>
                                    Unblock
                                  </button>
                                </li>
                              )}
                              {userRole === "donor" && (
                                <li>
                                  <button onClick={() => { closeMenu(); changeRole(u.email, "volunteer"); }}>
                                    Make volunteer
                                  </button>
                                </li>
                              )}
                              {userRole !== "admin" && (
                                <li>
                                  <button onClick={() => { closeMenu(); changeRole(u.email, "admin"); }}>
                                    Make admin
                                  </button>
                                </li>
                              )}
                            </ul>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {data.totalPages > 1 && (
            <div className="join mt-2 flex justify-center">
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
