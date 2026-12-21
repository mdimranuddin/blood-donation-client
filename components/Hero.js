"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[85vh] flex items-center justify-center text-center px-4 pb-44 sm:pb-0">
      <div className="dots-bg absolute inset-0" />
      <div className="glow-bg absolute inset-0" />
      <div className="absolute bottom-0 left-0 w-full h-40" style={{ background: "linear-gradient(to top, #0b0b10, transparent)" }} />

      <svg
        className="absolute left-1/2 -translate-x-1/2 bottom-16 w-[1200px] max-w-none h-20 min-[1200px]:left-0 min-[1200px]:translate-x-0 min-[1200px]:w-full"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="pulse-path"
          pathLength="100"
          d="M0 40 L525 40 L555 40 L575 8 L600 72 L625 24 L645 40 L1200 40"
          fill="none"
          stroke="#ff2d4f"
          strokeWidth="2"
        />
      </svg>

      <motion.div
        className="relative z-10 max-w-3xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="badge badge-outline badge-primary bg-base-100 mb-5">Every drop counts</span>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight text-glow">
          Be someone&apos;s <span className="text-primary">reason to live</span>
        </h1>
        <p className="mt-5 text-base md:text-lg opacity-70">
          Join thousands of donors across Bangladesh and help patients find blood when every minute matters.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link href="/register" className="btn btn-primary btn-lg glow-red">
            Join as a donor
          </Link>
          <Link href="/search" className="btn btn-outline btn-lg bg-base-100">
            Search donors
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
