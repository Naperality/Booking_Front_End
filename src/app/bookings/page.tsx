"use client";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      const res = await apiRequest("/bookings/me");
      
      if (res.status === 401) {
        router.push("/login"); // Redirect if token expired or missing
        return;
      }

      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
      setLoading(false);
    };
    loadData();
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0f172a] p-6 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">My Bookings</h1>
          <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="text-sm text-slate-400 hover:text-white">
            Logout
          </button>
        </div>

        {loading ? (
          <div className="text-slate-500">Connecting to Render backend...</div>
        ) : (
          <div className="grid gap-4">
            {bookings.length > 0 ? (
              bookings.map((b: any) => (
                <div key={b.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-blue-500/50 transition-all">
                  <div className="flex justify-between">
                    <h3 className="font-semibold text-lg">{b.serviceName || "Reservation"}</h3>
                    <span className="text-blue-400 text-xs font-mono uppercase tracking-widest">{b.status || "Pending"}</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-1">{b.date}</p>
                </div>
              ))
            ) : (
              <div className="rounded-xl border-2 border-dashed border-slate-800 p-20 text-center text-slate-500">
                No bookings found on your account.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}