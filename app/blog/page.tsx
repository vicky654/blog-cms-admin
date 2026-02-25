"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blog")
      .then((res) => setBlogs(res.data));
  }, []);

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-10">

        <h1 className="text-4xl font-bold text-center mb-16">
          Expert Insights & Publications
        </h1>

        <div className="grid md:grid-cols-3 gap-10">
          {blogs.map((b: any, i) => (
            <motion.div
              key={b._id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              <img
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
                className="h-48 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">
                  {b.title}
                </h3>

                <p className="text-gray-600 line-clamp-3 mb-4">
                  {b.content}
                </p>

                <a
                  href={`/blog/${b.slug}`}
                  className="text-blue-600 font-semibold"
                >
                  Read More →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
