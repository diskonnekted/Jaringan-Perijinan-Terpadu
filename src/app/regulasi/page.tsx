"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useMemo, useState } from "react";

const IZIN = [
  "Surat Keterangan Penelitian Lingkup Daerah Kabupaten atau Kota",
  "Surat Tanda Penyehat Tradisional",
  "Pencabutan Izin Apotek",
  "Izin Tenaga Pelaksana Perkawinan Ternak",
  "Surat Izin Usaha Veteriner (SIVET)",
  "Izin Praktek Tenaga Medik Veteriner Dokter Hewan Umum/Spesialis",
  "Izin Praktek Tenaga Paramedik dan Sarjana Kedokteran Hewan",
  "Izin Trayek atau Operasi Angkutan Umum",
  "Kartu Pengawasan Angkutan Umum",
  "Izin Penggunaan Alun-Alun dan Ring Road Banjarnegara",
  "Izin Penggunaan Stadion Soemitro Kolopaking Banjarnegara",
  "Izin Penggunaan Gedung Olahraga (GOR)",
  "Izin Penyelenggaraan Perparkiran",
  "Izin Pendirian Program atau Satuan Pendidikan",
  "Izin Operasional Program atau Satuan Pendidikan",
  "Persetujuan Kesesuaian Kegiatan Pemanfaatan Ruang (PKKPR) Non Berusaha",
  "Pencabutan Izin Praktik Tenaga Medis dan Kesehatan",
  "Izin Tayang/Pemasangan Reklame",
] as const;

export default function RegulasiPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () =>
      IZIN.filter((i) => i.toLowerCase().includes(q.trim().toLowerCase())),
    [q]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">Regulasi & Jenis Izin</h1>
          <p className="mt-2 text-zinc-600">
            Daftar 18 jenis izin yang ditangani Dinas Perizinan Kabupaten Banjarnegara.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari jenis izin..."
              className="w-full sm:w-96 rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
            />
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((nama, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-zinc-200 bg-white p-5 hover:shadow-sm transition"
              >
                <h3 className="font-semibold text-zinc-900">{nama}</h3>
                <p className="mt-1 text-sm text-zinc-600">
                  Persyaratan, alur, dan dasar hukum dapat ditambahkan di sini.
                </p>
                <div className="mt-4 flex gap-2">
                  <a
                    href="/pemohon/ajukan"
                    className="rounded-md bg-[#1e3a8a] text-white px-3 py-1.5 text-sm hover:bg-[#162b68]"
                  >
                    Ajukan
                  </a>
                  <a
                    href="#"
                    className="rounded-md border border-[#1e3a8a] text-[#1e3a8a] px-3 py-1.5 text-sm hover:bg-[#1e3a8a]/5"
                  >
                    Lihat Regulasi
                  </a>
                  {nama.includes("Alun-Alun") && (
                    <a
                      href="/tracking/alun-alun"
                      className="rounded-md border border-[#dc2626] text-[#dc2626] px-3 py-1.5 text-sm hover:bg-[#dc2626]/5"
                    >
                      Contoh Tracking
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
