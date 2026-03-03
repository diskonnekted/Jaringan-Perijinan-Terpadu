type Props = {
  status: "Selesai" | "Proses" | "Ditolak" | "Menunggu";
};

export default function StatusBadge({ status }: Props) {
  const styles: Record<Props["status"], string> = {
    Selesai: "bg-[#16a34a]/10 text-[#16a34a] ring-1 ring-[#16a34a]/20",
    Proses: "bg-[#f59e0b]/10 text-[#f59e0b] ring-1 ring-[#f59e0b]/20",
    Ditolak: "bg-[#dc2626]/10 text-[#dc2626] ring-1 ring-[#dc2626]/20",
    Menunggu: "bg-[#2563eb]/10 text-[#2563eb] ring-1 ring-[#2563eb]/20",
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}
