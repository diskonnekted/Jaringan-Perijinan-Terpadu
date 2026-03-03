"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const ROLE_OPTIONS = [
  { value: "fo", label: "FO" },
  { value: "bo", label: "BO" },
  { value: "opd_dishub", label: "OPD • Dinas Perhubungan" },
  { value: "opd_dppkad", label: "OPD • DPPKAD" },
  { value: "opd_satpolpp", label: "OPD • Satpol PP" },
  { value: "opd_pupr", label: "OPD • PUPR" },
  { value: "verifikator", label: "Verifikator" },
  { value: "kadin", label: "Kadin" },
] as const;

export default function LoginRolePage() {
  const sp = useSearchParams();
  const router = useRouter();

  const initialRole = useMemo(() => {
    const q = sp.get("role");
    return ROLE_OPTIONS.some((r) => r.value === q) ? (q as (typeof ROLE_OPTIONS)[number]["value"]) : "fo";
  }, [sp]);

  const [role, setRole] = useState<(typeof ROLE_OPTIONS)[number]["value"]>(initialRole);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isRole = (v: string): v is (typeof ROLE_OPTIONS)[number]["value"] =>
    ROLE_OPTIONS.some((r) => r.value === v);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, username, password }),
      });
      if (res.ok) {
        const next = sp.get("next");
        if (next) {
          router.push(next);
          return;
        }
        if (role.startsWith("opd_")) {
          router.push(`/opd/${role.replace("opd_", "")}/dashboard`);
          return;
        }
        router.push(`/${role}/dashboard`);
      } else {
        const j = await res.json().catch(() => ({}));
        setError(j?.error ?? "Login gagal");
      }
    } catch {
      setError("Terjadi masalah jaringan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-md px-4 py-10">
          <h1 className="text-2xl font-bold text-[#1e3a8a]">Login Petugas</h1>
          <p className="mt-2 text-zinc-600">
            Pilih role dan masukkan kredensial sesuai konfigurasi server.
          </p>
          <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">Role</label>
                <select
                  value={role}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (isRole(v)) setRole(v);
                  }}
                  className="rounded-md border border-zinc-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">Username</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  autoComplete="username"
                  required
                />
              </div>
              <div className="grid gap-1.5">
                <label className="text-sm font-medium">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                  autoComplete="current-password"
                  required
                />
              </div>
              {error && (
                <div className="rounded-md border border-[#dc2626]/30 bg-[#dc2626]/5 p-3 text-sm text-[#7f1d1d]">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68] disabled:opacity-50"
              >
                {loading ? "Memproses..." : "Masuk"}
              </button>
              <div className="text-xs text-zinc-500">
                Superadmin: gunakan halaman <a className="text-[#1e3a8a] hover:underline" href="/superadmin">/superadmin</a>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
