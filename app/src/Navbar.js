"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-[#06152B] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <div className="text-xl font-bold">
          DPDP Consultants
        </div>

        <nav className="flex gap-8 text-sm">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <button className="bg-blue-500 px-5 py-2 rounded-lg">
          Contact Us
        </button>

      </div>
    </header>
  );
}
