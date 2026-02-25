export default function StatusBadge({ status }: { status: string }) {
  const colors: any = {
    published: "bg-green-100 text-green-600",
    draft: "bg-yellow-100 text-yellow-600",
    scheduled: "bg-blue-100 text-blue-600",
  };

  return (
    <span className={`px-2 py-1 rounded text-xs ${colors[status]}`}>
      {status}
    </span>
  );
}
