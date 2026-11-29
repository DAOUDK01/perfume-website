const STATUS_STYLES: Record<string, string> = {
  new: "bg-amber-100 text-amber-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-emerald-100 text-emerald-800",
  complete: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function StatusBadge({
  status,
  className = "",
}: {
  status?: string;
  className?: string;
}) {
  const value = status || "new";
  const style = STATUS_STYLES[value] || "bg-gray-100 text-gray-800";
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs rounded-full font-medium capitalize ${style} ${className}`}
    >
      {value}
    </span>
  );
}
