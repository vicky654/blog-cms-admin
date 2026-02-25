"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  FileText,
  MessageSquare,
  PenLine,
} from "lucide-react";
import Breadcrumb from "./components/Breadcrumb";



export default function Dashboard() {
  const [stats, setStats] = useState({
    blogs: 0,
    contacts: 0,
    drafts: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [blogsRes, contactsRes] = await Promise.all([
        axios.get("http://localhost:5000/api/blog"),
        axios.get("http://localhost:5000/api/contact"),
      ]);

      const blogs = blogsRes.data;
      const contacts = contactsRes.data;

      setStats({
        blogs: blogs.length,
        contacts: contacts.length,
        drafts: blogs.filter((b: any) => !b.published).length,
      });
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const cards = [
    {
      title: "Total Blogs",
      value: stats.blogs,
      icon: FileText,
      light: "bg-blue-50",
    },
    {
      title: "Contact Messages",
      value: stats.contacts,
      icon: MessageSquare,
      light: "bg-emerald-50",
    },
    {
      title: "Draft Blogs",
      value: stats.drafts,
      icon: PenLine,
      light: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-8">

      {/* BREADCRUMB */}
      <Breadcrumb
        items={[
          { label: "Dashboard" }
        ]}
      />

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500">
          Overview of your CMS
        </p>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((item, i) => {
          const Icon = item.icon;

          return (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">
                    {item.title}
                  </p>

                  {loading ? (
                    <div className="h-8 w-16 bg-gray-200 rounded mt-2 animate-pulse" />
                  ) : (
                    <h2 className="text-3xl font-bold mt-2 text-gray-800">
                      {item.value}
                    </h2>
                  )}
                </div>

                <div className={`${item.light} p-4 rounded-xl`}>
                  <Icon className="text-gray-700" size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* QUICK ACTIONS */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <h2 className="text-lg font-semibold mb-4 text-gray-800">
          Quick Actions
        </h2>

        <div className="flex gap-4">
          <a
            href="/admin/blog/create"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow transition"
          >
            + New Blog
          </a>

          <a
            href="/admin/contacts"
            className="bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-lg shadow transition"
          >
            View Contacts
          </a>
        </div>
      </div>
    </div>
  );
}
