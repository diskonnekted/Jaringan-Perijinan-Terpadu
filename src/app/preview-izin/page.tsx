import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VerifiedBadge from "@/components/VerifiedBadge";

export default function PreviewIzin() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">Preview Izin Terbit</h1>
          <div className="mt-4 flex items-center gap-3">
            <VerifiedBadge />
          </div>
          <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 grid md:grid-cols-[1fr_180px] gap-6">
            <div className="min-h-72 border border-dashed border-zinc-300 rounded-lg p-6 text-sm text-zinc-500">
              Placeholder dokumen izin (PDF/Image preview)
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-zinc-500">Nomor Register</p>
                <p className="font-medium">REG-002</p>
              </div>
              <div>
                <p className="text-sm text-zinc-500">Jenis Izin</p>
                <p className="font-medium">Izin Penggunaan Alun-Alun</p>
              </div>
              <div className="pt-2">
                <p className="text-sm font-medium">QR Code Validasi</p>
                <div className="mt-2 rounded-lg border border-zinc-300 bg-zinc-50 h-40 flex items-center justify-center text-xs text-zinc-500">
                  QR Code Placeholder
                </div>
              </div>
              <div className="pt-2">
                <a
                  href="#"
                  className="inline-flex rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68]"
                >
                  Unduh Izin
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
