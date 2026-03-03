"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function PengaduanPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">Pengaduan</h1>
          <p className="mt-2 text-zinc-600">
            Sampaikan keluhan, saran, atau masukan terkait layanan perizinan.
          </p>
          <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
            {submitted ? (
              <div className="rounded-md border border-[#16a34a]/30 bg-[#16a34a]/5 p-4 text-sm text-[#14532d]">
                Terima kasih. Pengaduan Anda telah terekam.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid gap-4"
              >
                <div className="grid gap-1.5">
                  <label className="text-sm font-medium">Nama</label>
                  <input
                    required
                    className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <div className="grid gap-1.5">
                  <label className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    required
                    className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <div className="grid gap-1.5">
                  <label className="text-sm font-medium">Pesan</label>
                  <textarea
                    required
                    rows={5}
                    className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68]"
                >
                  Kirim
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
