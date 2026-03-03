import { cookies } from "next/headers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { redirect } from "next/navigation";

export default async function SuperadminDashboard() {
  const cookieStore = await cookies();
  const session = cookieStore.get("sa_session")?.value;
  if (session !== "ok") {
    redirect("/superadmin");
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">Dashboard Superadmin</h1>
          <p className="mt-2 text-zinc-600">
            Halaman ini hanya dapat diakses setelah login superadmin.
          </p>
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-zinc-200 bg-white p-5">
              <p className="text-sm text-zinc-500">Total Permohonan</p>
              <p className="mt-1 text-2xl font-semibold">—</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5">
              <p className="text-sm text-zinc-500">OPD Aktif</p>
              <p className="mt-1 text-2xl font-semibold">—</p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5">
              <p className="text-sm text-zinc-500">Pengguna</p>
              <p className="mt-1 text-2xl font-semibold">—</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
