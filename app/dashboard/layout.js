"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const menus = {
  donor: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/my-donation-requests", label: "My Donation Requests" },
    { href: "/dashboard/create-donation-request", label: "Create Donation Request" },
    { href: "/dashboard/profile", label: "Profile" },
  ],
  volunteer: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/all-blood-donation-request", label: "All Blood Donation Request" },
    { href: "/dashboard/profile", label: "Profile" },
  ],
  admin: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/all-users", label: "All Users" },
    { href: "/dashboard/all-blood-donation-request", label: "All Blood Donation Request" },
    { href: "/dashboard/profile", label: "Profile" },
  ],
};

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  if (isPending || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  const items = menus[user.role] || menus.donor;

  function closeDrawer() {
    const box = document.getElementById("dash-drawer");
    if (box) box.checked = false;
  }

  async function handleLogout() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="drawer lg:drawer-open">
      <input id="dash-drawer" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col min-h-screen">
        <div className="navbar glass lg:hidden sticky top-0 z-30">
          <label htmlFor="dash-drawer" className="btn btn-ghost btn-square" aria-label="Open menu">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <span className="text-lg font-bold">
            <span className="text-primary">Life</span>Drop
          </span>
        </div>

        <div className="flex-1 p-4 md:p-8">{children}</div>
      </div>

      <div className="drawer-side z-40">
        <label htmlFor="dash-drawer" aria-label="Close menu" className="drawer-overlay" />
        <aside className="w-72 min-h-full bg-base-200 border-r border-base-300 p-4 flex flex-col gap-4">
          <Link href="/" className="text-2xl font-bold px-2">
            <span className="text-primary">Life</span>Drop
          </Link>

          <div className="glass rounded-box p-3 flex items-center gap-3">
            <div className="avatar">
              <div className="w-11 rounded-full ring ring-primary ring-offset-2 ring-offset-base-200">
                <img src={user.image || "https://placehold.co/80x80?text=U"} alt={user.name} />
              </div>
            </div>
            <div className="min-w-0">
              <p className="font-semibold truncate">{user.name}</p>
              <span className="badge badge-primary badge-sm capitalize">{user.role}</span>
            </div>
          </div>

          <ul className="menu w-full gap-1 p-0">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeDrawer}
                  className={pathname === item.href ? "menu-active" : ""}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-2">
            <Link href="/" className="btn btn-outline btn-sm">Back to home</Link>
            <button onClick={handleLogout} className="btn btn-ghost btn-sm text-error">Logout</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
