import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoleGate from "@/components/RoleGate";
import LogoutButton from "@/components/LogoutButton";

export default function OpdDishubDashboard() {
  return (
    <RoleGate role="opd_dishub">
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl font-bold text-[#1e3a8a]">
                OPD • Dinas Perhubungan
              </h1>
              <LogoutButton />
            </div>
            <p className="mt-2 text-zinc-600">
              Petugas OPD hanya dapat menerbitkan rekomendasi untuk Verifikator Dinas Perizinan.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </RoleGate>
  );
}

