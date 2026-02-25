"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const path = usePathname();

  const item = (href: string, label: string) => (
    <Link
      href={href}
      className={`block px-4 py-3 rounded-lg transition ${
        path === href
          ? "bg-blue-600 text-white"
          : "text-gray-400 hover:text-white hover:bg-gray-800"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <aside className="w-64 bg-black text-white p-6">
      <h2 className="text-2xl font-bold mb-10">CMS Admin</h2>

      <nav className="space-y-3">
        {item("/admin", "Dashboard")}
        {item("/admin/blog", "Blogs")}
        {item("/admin/contacts", "Contacts")}
      </nav>
    </aside>
  );
}
