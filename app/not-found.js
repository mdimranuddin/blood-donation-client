import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-4rem)] relative flex items-center justify-center text-center px-4 overflow-hidden">
      <div className="dots-bg absolute inset-0" />
      <div className="glow-bg absolute inset-0" />
      <div className="relative z-10">
        <p className="text-7xl font-bold text-primary text-glow">404</p>
        <h1 className="mt-3 text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 opacity-70">The page you are looking for does not exist.</p>
        <Link href="/" className="btn btn-primary mt-6">
          Back to home
        </Link>
      </div>
    </main>
  );
}
