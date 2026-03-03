export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-zinc-600">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Pemkab Banjarnegara • JITU</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#1e3a8a]">Kontak</a>
            <a href="#" className="hover:text-[#1e3a8a]">Sosial Media</a>
            <a href="#" className="hover:text-[#1e3a8a]">Kebijakan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
