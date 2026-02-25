"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import BlogForm from "@/app/admin/components/BlogForm";
import { useParams } from "next/navigation";

export default function EditBlogPage() {
  const params = useParams();
  const id = params.id as string;

  const [blog, setBlog] = useState<any>(null);

  useEffect(() => {
    if (!id) return;

    axios.get(`http://localhost:5000/api/blog/id/${id}`, {
      headers: {
        "Cache-Control": "no-cache",
      },
    })
    .then((res) => {
      console.log("EDIT DATA:", res.data);
      setBlog(res.data);
    });
  }, [id]);

  if (!blog) return <div className="p-10">Loading...</div>;

  return <BlogForm initialData={blog} editMode />;
}
