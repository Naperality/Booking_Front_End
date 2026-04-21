"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_45%_at_50%_50%,#1e293b_0%,#020617_100%)]" />
      
      <main className="max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl mb-6">
          Booking <span className="text-blue-500">System</span>
        </h1>
        <p className="text-slate-400 text-lg mb-10 leading-relaxed">
          Manage your Tele-Driving Trainer sessions with our secure, 
          real-time booking platform powered by Spring Boot & Next.js.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/25"
          >
            Get Started
          </Link>
          <Link
            href="/bookings"
            className="px-8 py-3 bg-slate-800 text-white rounded-full font-semibold border border-slate-700 hover:bg-slate-700 transition-all"
          >
            View My Bookings
          </Link>
        </div>
      </main>

      <footer className="mt-20 text-slate-600 text-sm font-mono">
        CONNECTED TO RENDER_BACKEND // STATUS: ONLINE
      </footer>
    </div>
  );
}