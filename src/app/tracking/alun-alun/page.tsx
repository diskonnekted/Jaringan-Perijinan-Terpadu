import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BranchTimeline from "@/components/BranchTimeline";
import type { Step } from "@/components/Timeline";

export default function AlunAlunTimeline() {
  const preSteps: Step[] = [
    { title: "Pemohon", status: "Selesai", tanggal: "01-03-2026", durasi: "1 hari", sla: "2 hari" },
    { title: "FO", status: "Selesai", tanggal: "02-03-2026", durasi: "2 jam", sla: "4 jam" },
  ];

  const parallel = [
    {
      name: "Dinas Perhubungan",
      items: [
        { title: "Rekomendasi OPD (Dishub)", status: "Proses", tanggal: "03-03-2026", durasi: "6 jam", sla: "1 hari" },
      ],
    },
    {
      name: "DPPKAD",
      items: [
        { title: "Rekomendasi OPD (DPPKAD)", status: "Menunggu", tanggal: "-", durasi: "-", sla: "1 hari" },
      ],
    },
    {
      name: "Satpol PP",
      items: [
        { title: "Rekomendasi OPD (Satpol PP)", status: "Selesai", tanggal: "03-03-2026", durasi: "2 jam", sla: "8 jam" },
      ],
    },
    {
      name: "PUPR",
      items: [
        { title: "Rekomendasi OPD (PUPR)", status: "Proses", tanggal: "03-03-2026", durasi: "3 jam", sla: "8 jam" },
      ],
    },
  ];

  const postSteps: Step[] = [
    { title: "Verifikator (Dinas Perizinan)", status: "Menunggu", tanggal: "-", durasi: "-", sla: "1 hari" },
    { title: "Kadin", status: "Menunggu", tanggal: "-", durasi: "-", sla: "1 hari" },
    { title: "Selesai", status: "Menunggu", tanggal: "-", durasi: "-" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">
            Contoh Timeline Cabang • Izin Penggunaan Alun-Alun
          </h1>
          <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
            <BranchTimeline
              preSteps={preSteps}
              parallel={parallel}
              postSteps={postSteps}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
