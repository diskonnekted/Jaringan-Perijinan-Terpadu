import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatusBadge from "@/components/StatusBadge";

export default function PemohonDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">
            Dashboard Pemohon
          </h1>

          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-zinc-200 bg-white p-5">
              <p className="text-sm text-zinc-500">Izin Aktif</p>
              <p className="mt-1 text-2xl font-semibold">3</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5">
              <p className="text-sm text-zinc-500">Dalam Proses</p>
              <p className="mt-1 text-2xl font-semibold">2</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5">
              <p className="text-sm text-zinc-500">Selesai</p>
              <p className="mt-1 text-2xl font-semibold">12</p>
            </div>
          </div>

          <div className="mt-6 flex">
            <a
              href="#"
              className="rounded-md bg-[#dc2626] px-4 py-2 text-white hover:bg-[#b71e1e]"
            >
              Ajukan Izin Baru
            </a>
          </div>

          <div className="mt-6 rounded-lg border border-zinc-200 bg-white">
            <div className="px-6 py-4 border-b border-zinc-200">
              <h2 className="font-semibold">Riwayat Permohonan</h2>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-zinc-500">
                    <th className="py-2 pr-4">Nomor</th>
                    <th className="py-2 pr-4">Jenis Izin</th>
                    <th className="py-2 pr-4">Tanggal</th>
                    <th className="py-2 pr-4">Status</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-800">
                  <tr className="border-t border-zinc-200">
                    <td className="py-2 pr-4">REG-001</td>
                    <td className="py-2 pr-4">Izin Usaha</td>
                    <td className="py-2 pr-4">01-03-2026</td>
                    <td className="py-2 pr-4">
                      <StatusBadge status="Proses" />
                    </td>
                  </tr>
                  <tr className="border-t border-zinc-200">
                    <td className="py-2 pr-4">REG-002</td>
                    <td className="py-2 pr-4">Izin Event</td>
                    <td className="py-2 pr-4">27-02-2026</td>
                    <td className="py-2 pr-4">
                      <StatusBadge status="Selesai" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
