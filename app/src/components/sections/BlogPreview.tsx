"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Container from "../layout/Container";
import Link from "next/link";

export default function BlogPreview() {
  const [blogs, setBlogs] = useState<any[]>([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/blog")
      .then(res => setBlogs(res.data));
  }, []);

  return (
    <section className="py-24">
      <Container>

        <h2 className="text-4xl font-bold mb-12">
          Latest Insights
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map(b => (
            <Link href={`/blog/${b.slug}`} key={b._id}>
              <div className="bg-[#0B2344] rounded-xl overflow-hidden hover:scale-105 transition">

                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                  className="h-48 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {b.title}
                  </h3>

                  <p className="text-gray-400 line-clamp-3">
                    {b.content}
                  </p>
                </div>

              </div>
            </Link>
          ))}
        </div>

      </Container>
    </section>
  );
}
