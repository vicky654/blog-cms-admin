export default function DataTable({
  headers,
  children,
}: {
  headers: string[];
  children: React.ReactNode;
}) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b bg-gray-50">
          {headers.map((h) => (
            <th key={h} className="p-3 text-sm">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}
