import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatusBadge from "@/components/StatusBadge";

export default function PengelolaDashboard() {
  const items = [
    { nomor: "REG-003", jenis: "Rekom Teknis", waktu: "2 jam lalu", status: "Proses" as const },
    { nomor: "REG-004", jenis: "Verifikasi", waktu: "Kemarin", status: "Menunggu" as const },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-[220px_1fr] gap-6">
          <aside className="rounded-lg border border-zinc-200 bg-white p-4">
            <nav className="space-y-2 text-sm">
              <a href="#" className="block rounded-md px-3 py-2 bg-[#1e3a8a]/5 text-[#1e3a8a]">Task Inbox</a>
              <a href="#" className="block rounded-md px-3 py-2 hover:bg-zinc-100">Rekomendasi Teknis</a>
              <a href="#" className="block rounded-md px-3 py-2 hover:bg-zinc-100">Cetak Form</a>
              <a href="#" className="block rounded-md px-3 py-2 hover:bg-zinc-100">Log Activity</a>
            </nav>
          </aside>
          <section>
            <h1 className="text-2xl font-bold text-[#1e3a8a]">Task Inbox</h1>
            <div className="mt-4 rounded-lg border border-zinc-200 bg-white">
              <div className="px-6 py-4 border-b border-zinc-200">
                <h2 className="font-semibold">Daftar Permohonan</h2>
              </div>
              <div className="p-6">
                <ul className="divide-y divide-zinc-200">
                  {items.map((it) => (
                    <li key={it.nomor} className="py-3 flex items-center justify-between">
                      <div>
                        <p className="font-medium">{it.nomor} • {it.jenis}</p>
                        <p className="text-xs text-zinc-500">{it.waktu}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <StatusBadge status={it.status} />
                        <div className="flex gap-2">
                          <button className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-50">Kembalikan</button>
                          <button className="rounded-md bg-[#16a34a] text-white px-3 py-1.5 text-sm hover:bg-[#12823b]">Setujui</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
