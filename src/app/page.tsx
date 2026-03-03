import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-white border-b border-zinc-200">
          <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-3">
                <Image
                  src="/logo.png"
                  alt="Logo JITU"
                  width={96}
                  height={96}
                  priority
                />
                <span className="hidden sm:inline text-[#1e3a8a] font-semibold text-xl">
                  JITU
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#1e3a8a]">
                JITU: Jaringan Izin Terpadu Banjarnegara
              </h1>
              <p className="mt-4 text-zinc-600">
                Layanan perizinan modern, transparan, dan cepat. Cek proses
                permohonan Anda dan ajukan izin baru melalui portal terpadu.
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href="/tracking"
                  className="inline-flex items-center rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68] transition"
                >
                  Cek Tracking Izin
                </a>
                <a
                  href="/pemohon/dashboard"
                  className="inline-flex items-center rounded-md border border-[#1e3a8a] px-4 py-2 text-[#1e3a8a] hover:bg-[#1e3a8a]/5 transition"
                >
                  Daftar Izin Online
                </a>
              </div>
            </div>
            <div className="bg-[#f3f4f6] rounded-lg h-56 sm:h-72 border border-zinc-200 overflow-hidden relative">
              <Image
                src="/slider1.jpg"
                alt="Informasi publik"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 grid sm:grid-cols-2 gap-6">
          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-zinc-900">
              Cek Tracking Izin
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Masukkan Nomor Register untuk melihat status permohonan.
            </p>
            <div className="mt-4 flex gap-2">
              <input
                type="text"
                placeholder="Nomor Register"
                className="flex-1 rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
              />
              <a
                href="/tracking"
                className="rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68]"
              >
                Cari
              </a>
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-6">
            <h3 className="text-lg font-semibold text-zinc-900">
              Daftar Izin Online
            </h3>
            <p className="mt-1 text-sm text-zinc-600">
              Ajukan izin baru melalui portal JITU.
            </p>
            <a
              href="/pemohon/dashboard"
              className="mt-4 inline-flex rounded-md bg-[#dc2626] px-4 py-2 text-white hover:bg-[#b71e1e]"
            >
              Ajukan Izin Baru
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
