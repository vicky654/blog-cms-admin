"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb";
import Swal from "sweetalert2";

export default function BlogList() {
  const [blogs, setBlogs] = useState<any[]>([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await axios.get("http://localhost:5000/api/blog");
    setBlogs(res.data);
  };

  const deleteBlog = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete Blog?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:5000/api/blog/${id}`);

        setBlogs((prev) => prev.filter((b) => b._id !== id));

        Swal.fire({
          title: "Deleted!",
          text: "Blog has been deleted.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      } catch (err) {
        Swal.fire("Error", "Something went wrong", "error");
      }
    }
  };

  return (
    <div className="space-y-6">

      <Breadcrumb
        items={[
          { label: "Dashboard", href: "/admin" },
          { label: "Blogs" }
        ]}
      />

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Blogs</h1>
          <p className="text-gray-500 text-sm">
            Manage all blog posts
          </p>
        </div>

        <Link
          href="/admin/blog/create"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg shadow transition"
        >
          <Plus size={18} />
          New Blog
        </Link>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left p-4 font-semibold">Title</th>
              <th className="text-left p-4 font-semibold">Status</th>
              <th className="text-right p-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((b) => (
              <tr key={b._id} className="border-t hover:bg-gray-50 transition">
                <td className="p-4 font-medium text-gray-800">
                  {b.title}
                </td>

               <td className="p-4">
  {b.status === "draft" && (
    <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs">
      Draft
    </span>
  )}

  {b.status === "scheduled" && (
    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
      Scheduled
    </span>
  )}

  {b.status === "published" && (
    <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs">
      Published
    </span>
  )}
</td>


                <td className="p-4 text-right flex justify-end gap-4">
                  <Link
                    href={`/admin/blog/edit/${b._id}`}
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium transition cursor-pointer"
                  >
                    <Pencil size={16} />
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteBlog(b._id)}
                    className="flex items-center gap-1 text-red-600 hover:text-red-800 font-medium transition cursor-pointer"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {blogs.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            No blogs yet
          </div>
        )}
      </div>
    </div>
  );
}
