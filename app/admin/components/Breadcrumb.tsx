"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ items }: any) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-500">
      {items.map((item: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          {item.href ? (
            <Link href={item.href} className="hover:text-blue-600">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-gray-800">
              {item.label}
            </span>
          )}
          {i !== items.length - 1 && <ChevronRight size={16} />}
        </div>
      ))}
    </div>
  );
}
