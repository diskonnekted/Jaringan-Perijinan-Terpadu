import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Timeline, { type Step } from "@/components/Timeline";

export const dynamic = "force-static";

export default function TrackingPage() {
  const steps: Step[] = [
    {
      title: "Pemohon",
      status: "Selesai",
      tanggal: "01-03-2026",
      durasi: "1 hari",
    },
    {
      title: "FO",
      status: "Proses",
      tanggal: "02-03-2026",
      durasi: "2 jam",
    },
    {
      title: "BO",
      status: "Menunggu",
      tanggal: "-",
      durasi: "-",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">
            Tracking Permohonan
          </h1>
          <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Nomor Register"
                className="flex-1 rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
              />
              <button
                type="submit"
                className="rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68]"
              >
                Cari
              </button>
            </form>
            <div className="mt-8">
              <Timeline steps={steps} />
            </div>
            <div className="mt-6">
              <a
                href="/tracking/alun-alun"
                className="inline-flex rounded-md border border-[#1e3a8a] px-3 py-1.5 text-sm text-[#1e3a8a] hover:bg-[#1e3a8a]/5"
              >
                Lihat contoh timeline cabang (Izin Alun-Alun)
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
