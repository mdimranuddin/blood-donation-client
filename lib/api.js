import { authClient } from "@/lib/auth-client";

export async function apiFetch(path, options = {}) {
  const { data } = await authClient.token();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
      Authorization: `Bearer ${data?.token}`,
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.message || "Request failed");
  }
  return body;
}
