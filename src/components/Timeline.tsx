export type Step = {
  title: string;
  status: "Selesai" | "Proses" | "Ditolak" | "Menunggu";
  tanggal: string;
  durasi: string;
  sla?: string;
  alasan?: string;
};

export default function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative border-l border-zinc-200 pl-6">
      {steps.map((s, idx) => (
        <li key={idx} className="mb-8">
          <div className="absolute -left-2.5 mt-1.5 h-3 w-3 rounded-full border-2 border-white shadow ring-2 ring-[#1e3a8a] bg-white" />
          <div className="flex items-center justify-between gap-4">
            <h4 className="text-sm font-semibold text-zinc-900">{s.title}</h4>
            <span className="text-xs text-zinc-500">{s.tanggal}</span>
          </div>
          <p className="mt-1 text-sm text-zinc-600">Durasi: {s.durasi}</p>
          <p className="mt-1">
            <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ring-1"
              style={{
                backgroundColor:
                  s.status === "Selesai"
                    ? "#16a34a1a"
                    : s.status === "Proses"
                    ? "#f59e0b1a"
                    : s.status === "Ditolak"
                    ? "#dc26261a"
                    : "#2563eb1a",
                color:
                  s.status === "Selesai"
                    ? "#16a34a"
                    : s.status === "Proses"
                    ? "#f59e0b"
                    : s.status === "Ditolak"
                    ? "#dc2626"
                    : "#2563eb",
                borderColor:
                  s.status === "Selesai"
                    ? "#16a34a33"
                    : s.status === "Proses"
                    ? "#f59e0b33"
                    : s.status === "Ditolak"
                    ? "#dc262633"
                    : "#2563eb33",
              }}
            >
              {s.status}
            </span>
          </p>
          {s.alasan && (
            <div className="mt-2 rounded-md border border-[#dc2626]/30 bg-[#dc2626]/5 p-3 text-sm text-[#7f1d1d]">
              Alasan penolakan: {s.alasan}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
