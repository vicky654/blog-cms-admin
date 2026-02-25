"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Breadcrumb from "../components/Breadcrumb";
import { Mail } from "lucide-react";

export default function Contacts() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/api/contact")
      .then(res => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">

      {/* BREADCRUMB */}
      <Breadcrumb
        items={[
          { label: "Dashboard", href: "/admin" },
          { label: "Contacts" }
        ]}
      />

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Contact Submissions
        </h1>
        <p className="text-gray-500 text-sm">
          Messages submitted from website contact form
        </p>
      </div>

      {/* LIST */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

        {loading && (
          <div className="p-10 text-center text-gray-400">
            Loading...
          </div>
        )}

        {!loading && data.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            No contact messages yet
          </div>
        )}

        {!loading &&
          data.map((c) => (
            <div
              key={c._id}
              className="p-6 border-b last:border-0 hover:bg-gray-50 transition cursor-pointer"
            >
              <div className="flex items-start justify-between ">

                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-800">
                    {c.name}
                  </h3>

                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <Mail size={14} />
                    {c.email}
                  </p>

                  <p className="text-gray-700 mt-2">
                    {c.message}
                  </p>
                </div>

                <div className="text-xs text-gray-400">
                  {new Date(c.createdAt).toLocaleDateString()}
                </div>

              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
