import StatusBadge from "@/components/StatusBadge";
import type { Step } from "@/components/Timeline";

type LaneItem = Step;
type Lane = {
  name: string;
  items: LaneItem[];
};

export default function BranchTimeline({
  preSteps,
  parallel,
  postSteps,
}: {
  preSteps: Step[];
  parallel: Lane[];
  postSteps: Step[];
}) {
  const parseMinutes = (text: string) => {
    const t = text.trim().toLowerCase();
    if (!t || t === "-" ) return 0;
    const parts = t.split(" ");
    const n = parseFloat(parts[0]);
    if (Number.isNaN(n)) return 0;
    if (t.includes("hari")) return Math.round(n * 24 * 60);
    if (t.includes("jam")) return Math.round(n * 60);
    if (t.includes("menit")) return Math.round(n);
    return 0;
  };
  const fmt = (m: number) => {
    const d = Math.floor(m / (24 * 60));
    const h = Math.floor((m % (24 * 60)) / 60);
    const min = Math.floor(m % 60);
    if (d > 0) return `${d} hari ${h} jam`;
    if (h > 0) return `${h} jam ${min} menit`;
    return `${min} menit`;
  };
  const preTotal = preSteps.reduce((acc, s) => acc + parseMinutes(s.durasi), 0);
  const laneTotals = parallel.map((lane) =>
    lane.items.reduce((acc, s) => acc + parseMinutes(s.durasi), 0)
  );
  const parallelTotal = laneTotals.length ? Math.max(...laneTotals) : 0;
  const postTotal = postSteps.reduce((acc, s) => acc + parseMinutes(s.durasi), 0);
  const allComplete =
    parallel.length > 0 &&
    parallel.every((lane) => lane.items.every((s) => s.status === "Selesai"));

  return (
    <div className="space-y-8">
      <ol className="relative border-l border-zinc-200 pl-6">
        {preSteps.map((s, idx) => (
          <li key={`pre-${idx}`} className="mb-8">
            <div className="absolute -left-2.5 mt-1.5 h-3 w-3 rounded-full border-2 border-white shadow ring-2 ring-[#1e3a8a] bg-white" />
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-sm font-semibold text-zinc-900">{s.title}</h4>
              <span className="text-xs text-zinc-500">{s.tanggal}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-600">Durasi: {s.durasi}</p>
            {s.sla && (
              <div className="mt-1 text-xs">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 font-medium ring-1 ${
                    parseMinutes(s.durasi) <= parseMinutes(s.sla)
                      ? "bg-[#16a34a]/10 text-[#16a34a] ring-[#16a34a]/20"
                      : "bg-[#dc2626]/10 text-[#dc2626] ring-[#dc2626]/20"
                  }`}
                >
                  SLA {s.sla} •{" "}
                  {parseMinutes(s.durasi) <= parseMinutes(s.sla)
                    ? "Terpenuhi"
                    : "Terlewati"}
                </span>
              </div>
            )}
            <div className="mt-1">
              <StatusBadge status={s.status} />
            </div>
            {s.alasan && (
              <div className="mt-2 rounded-md border border-[#dc2626]/30 bg-[#dc2626]/5 p-3 text-sm text-[#7f1d1d]">
                Alasan penolakan: {s.alasan}
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="rounded-lg border border-zinc-200 bg-white">
        <div className="px-6 py-3 border-b border-zinc-200 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-700">Proses Paralel OPD</p>
            <p className="text-xs text-zinc-500">Menunggu penyelesaian semua OPD sebelum lanjut</p>
          </div>
          <div
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ${
              allComplete
                ? "bg-[#16a34a]/10 text-[#16a34a] ring-[#16a34a]/20"
                : "bg-[#f59e0b]/10 text-[#92400e] ring-[#f59e0b]/20"
            }`}
          >
            {allComplete
              ? "Semua lane selesai"
              : `Menunggu ${parallel.filter(
                  (l) => !l.items.every((s) => s.status === "Selesai")
                ).length} dari ${parallel.length} lane`}
          </div>
        </div>
        <div className="p-6 grid sm:grid-cols-2 gap-6">
          {parallel.map((lane) => (
            <div key={lane.name}>
              <h5 className="text-sm font-semibold text-[#1e3a8a]">{lane.name}</h5>
              <ol className="mt-3 relative border-l border-zinc-200 pl-6">
                {lane.items.map((s, idx) => (
                  <li key={`${lane.name}-${idx}`} className="mb-6">
                    <div className="absolute -left-2.5 mt-1.5 h-3 w-3 rounded-full border-2 border-white shadow ring-2 ring-[#1e3a8a] bg-white" />
                    <div className="flex items-center justify-between gap-4">
                      <h6 className="text-sm font-medium text-zinc-900">{s.title}</h6>
                      <span className="text-xs text-zinc-500">{s.tanggal}</span>
                    </div>
                    <p className="mt-1 text-sm text-zinc-600">Durasi: {s.durasi}</p>
                    {s.sla && (
                      <div className="mt-1 text-xs">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 font-medium ring-1 ${
                            parseMinutes(s.durasi) <= parseMinutes(s.sla)
                              ? "bg-[#16a34a]/10 text-[#16a34a] ring-[#16a34a]/20"
                              : "bg-[#dc2626]/10 text-[#dc2626] ring-[#dc2626]/20"
                          }`}
                        >
                          SLA {s.sla} •{" "}
                          {parseMinutes(s.durasi) <= parseMinutes(s.sla)
                            ? "Terpenuhi"
                            : "Terlewati"}
                        </span>
                      </div>
                    )}
                    <div className="mt-1">
                      <StatusBadge status={s.status} />
                    </div>
                    {s.alasan && (
                      <div className="mt-2 rounded-md border border-[#dc2626]/30 bg-[#dc2626]/5 p-3 text-xs text-[#7f1d1d]">
                        Alasan penolakan: {s.alasan}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
              <div className="mt-2 text-xs text-zinc-600">
                Durasi agregat lane: {fmt(
                  lane.items.reduce((acc, s) => acc + parseMinutes(s.durasi), 0)
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 pb-4 text-xs text-zinc-700">
          Durasi agregat paralel (terlama): {fmt(parallelTotal)}
        </div>
      </div>

      <ol className="relative border-l border-zinc-200 pl-6">
        {postSteps.map((s, idx) => (
          <li key={`post-${idx}`} className="mb-8">
            <div className="absolute -left-2.5 mt-1.5 h-3 w-3 rounded-full border-2 border-white shadow ring-2 ring-[#1e3a8a] bg-white" />
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-sm font-semibold text-zinc-900">{s.title}</h4>
              <span className="text-xs text-zinc-500">{s.tanggal}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-600">Durasi: {s.durasi}</p>
            {s.sla && (
              <div className="mt-1 text-xs">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 font-medium ring-1 ${
                    parseMinutes(s.durasi) <= parseMinutes(s.sla)
                      ? "bg-[#16a34a]/10 text-[#16a34a] ring-[#16a34a]/20"
                      : "bg-[#dc2626]/10 text-[#dc2626] ring-[#dc2626]/20"
                  }`}
                >
                  SLA {s.sla} •{" "}
                  {parseMinutes(s.durasi) <= parseMinutes(s.sla)
                    ? "Terpenuhi"
                    : "Terlewati"}
                </span>
              </div>
            )}
            <div className="mt-1">
              <StatusBadge status={s.status} />
            </div>
            {s.alasan && (
              <div className="mt-2 rounded-md border border-[#dc2626]/30 bg-[#dc2626]/5 p-3 text-sm text-[#7f1d1d]">
                Alasan penolakan: {s.alasan}
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="text-xs text-zinc-700 space-y-1">
        <div>Durasi agregat pre-steps: {fmt(preTotal)}</div>
        <div>Durasi agregat post-steps: {fmt(postTotal)}</div>
      </div>
    </div>
  );
}
