import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoleGate from "@/components/RoleGate";
import LogoutButton from "@/components/LogoutButton";

export default function VerifikatorDashboard() {
  return (
    <RoleGate role="verifikator">
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-10">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl font-bold text-[#1e3a8a]">Dashboard Verifikator</h1>
              <LogoutButton />
            </div>
            <p className="mt-2 text-zinc-600">
              Area ini khusus verifikator untuk pemeriksaan akhir.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </RoleGate>
  );
}

