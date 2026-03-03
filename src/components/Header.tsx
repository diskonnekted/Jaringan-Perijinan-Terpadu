import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-zinc-200">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo JITU" width={28} height={28} />
            <span className="font-semibold text-[#1e3a8a]">JITU</span>
          </div>
          <span className="text-sm text-zinc-500 hidden sm:inline">
            Jaringan Izin Terpadu Banjarnegara
          </span>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-zinc-700 hover:text-[#1e3a8a]">
            Beranda
          </Link>
          <Link href="/tracking" className="text-zinc-700 hover:text-[#1e3a8a]">
            Tracking
          </Link>
          <Link href="/regulasi" className="text-zinc-700 hover:text-[#1e3a8a]">
            Regulasi
          </Link>
          <Link
            href="/pengaduan"
            className="text-zinc-700 hover:text-[#1e3a8a]"
          >
            Pengaduan
          </Link>
          <Link
            href="/pemohon/dashboard"
            className="rounded-md bg-[#1e3a8a] text-white px-3 py-1.5 hover:bg-[#162b68] transition"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
