import Sidebar from "./components/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white px-8 py-4 shadow-sm flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">
            Admin Panel
          </h1>
          <span className="text-sm text-gray-500">Admin</span>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="bg-white rounded-xl shadow-sm p-8 max-w-5xl mx-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
