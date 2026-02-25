"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-[#08142b] text-white px-8 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <Link href="/" className="text-xl font-bold">
        DPDP Consultants
      </Link>

      {/* Menu */}
      <div className="flex gap-8 items-center">
        <Link href="/" className="hover:text-blue-400">Home</Link>
        <Link href="/about" className="hover:text-blue-400">About</Link>
        <Link href="/blog" className="hover:text-blue-400">Blog</Link>
        <Link href="/contact" className="hover:text-blue-400">Contact</Link>

        {/* ADMIN BUTTON */}
        <Link
          href="/admin"
          className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Admin
        </Link>
      </div>
    </nav>
  );
}
