import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoleGate from "@/components/RoleGate";
import LogoutButton from "@/components/LogoutButton";

export default function OpdDashboard() {
  return (
    <RoleGate role={["opd_dishub", "opd_dppkad", "opd_satpolpp", "opd_pupr"]}>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl font-bold text-[#1e3a8a]">Dashboard OPD</h1>
              <LogoutButton />
            </div>
            <p className="mt-2 text-zinc-600">
              Area ini khusus petugas OPD (rekomendasi teknis/validasi).
            </p>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href="/opd/dishub/dashboard"
                className="rounded-lg border border-zinc-200 bg-white p-4 hover:bg-zinc-50"
              >
                <p className="text-sm font-medium">Dinas Perhubungan</p>
                <p className="mt-1 text-xs text-zinc-500">Rekomendasi teknis</p>
              </a>
              <a
                href="/opd/dppkad/dashboard"
                className="rounded-lg border border-zinc-200 bg-white p-4 hover:bg-zinc-50"
              >
                <p className="text-sm font-medium">DPPKAD</p>
                <p className="mt-1 text-xs text-zinc-500">Rekomendasi teknis</p>
              </a>
              <a
                href="/opd/satpolpp/dashboard"
                className="rounded-lg border border-zinc-200 bg-white p-4 hover:bg-zinc-50"
              >
                <p className="text-sm font-medium">Satpol PP</p>
                <p className="mt-1 text-xs text-zinc-500">Rekomendasi teknis</p>
              </a>
              <a
                href="/opd/pupr/dashboard"
                className="rounded-lg border border-zinc-200 bg-white p-4 hover:bg-zinc-50"
              >
                <p className="text-sm font-medium">PUPR</p>
                <p className="mt-1 text-xs text-zinc-500">Rekomendasi teknis</p>
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </RoleGate>
  );
}
