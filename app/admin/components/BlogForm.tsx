"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Editor from "./Editor";
import { useRouter } from "next/navigation";
import Breadcrumb from "./Breadcrumb";

export default function BlogForm({ initialData, editMode }: any) {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [publishDate, setPublishDate] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDesc, setSeoDesc] = useState("");
  const [tags, setTags] = useState("");

  const [aiTopic, setAiTopic] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || "");
      setContent(initialData.content || "");
      setPublishDate(
        initialData.publishDate
          ? initialData.publishDate.slice(0, 16)
          : ""
      );
      setSeoTitle(initialData.seoTitle || "");
      setSeoDesc(initialData.seoDescription || "");
      setTags(initialData.tags?.join(",") || "");
    }
  }, [initialData]);

  const submit = async () => {
    const payload = {
      title,
      content,
      publishDate,
      seoTitle,
      seoDescription: seoDesc,
      tags: tags.split(",").map((t) => t.trim()),
    };

    if (editMode) {
      await axios.put(
        `http://localhost:5000/api/blog/${initialData._id}`,
        payload
      );
      // alert("Updatesssssssd");
    } else {
      await axios.post("http://localhost:5000/api/blog", payload);
      // alert("Created");
    }

    router.push("/admin/blog");
    router.refresh();
  };

  // 🔥 REAL AI GENERATOR
const generateAI = () => {
  const topics = [
    "Data Privacy",
    "AI in Business",
    "Cyber Security",
    "Startup Growth",
    "Digital Marketing",
    "Cloud Computing",
    "SaaS Platforms",
    "Web Development",
    "Compliance",
    "Automation"
  ];

  const adjectives = [
    "Ultimate",
    "Complete",
    "Modern",
    "Advanced",
    "Practical",
    "Professional",
    "2026 Guide",
    "Beginner Friendly",
    "Expert",
    "Real World"
  ];

  const pick = (arr: string[]) =>
    arr[Math.floor(Math.random() * arr.length)];

  const topic = pick(topics);
  const adj = pick(adjectives);

  const title = `${adj} Guide to ${topic} in 2026`;

  const paragraphs = [
    `<h2>Introduction</h2>
     <p>${topic} is rapidly evolving and businesses must adapt quickly.</p>`,

    `<h2>Why It Matters</h2>
     <p>Companies investing in ${topic} gain competitive advantage and efficiency.</p>`,

    `<h2>Key Strategies</h2>
     <p>Focus on automation, performance, and user experience.</p>`,

    `<h2>Future Trends</h2>
     <p>AI, compliance, and scalable infrastructure will dominate.</p>`,

    `<h2>Conclusion</h2>
     <p>Start implementing ${topic} strategies today to stay ahead.</p>`
  ];

  // shuffle paragraphs
  const content =
    paragraphs.sort(() => 0.5 - Math.random()).join("\n");

  const seoTitle = `${topic} Strategy Guide 2026`;
  const seoDesc = `Learn ${topic} strategies, trends and best practices for modern businesses.`;

  const tagsArr = [
    topic.toLowerCase(),
    "business",
    "technology",
    "growth",
    "strategy"
  ];

  setTitle(title);
  setContent(content);
  setSeoTitle(seoTitle);
  setSeoDesc(seoDesc);
  setTags(tagsArr.join(", "));
  setPublishDate(new Date().toISOString().slice(0, 16));
};



  return (
    <div className="space-y-6 text-gray-700">

      <Breadcrumb
        items={[
          { label: "Dashboard", href: "/admin" },
          { label: "Blogs", href: "/admin/blog" },
          { label: editMode ? "Edit Blog" : "Add Blog" }
        ]}
      />

      <div className="bg-white p-8 rounded-xl border shadow-sm space-y-6">

        <h2 className="text-xl font-semibold">
          {editMode ? "Edit Blog" : "Add Blog"}
        </h2>

        {/* 🔥 AI GENERATOR SECTION */}
        {/* <div className="bg-gray-50 p-4 rounded-lg border space-y-3">
          <label className="font-medium block">
            AI Blog Generator
          </label>

          <div className="flex gap-3">
            <input
              placeholder="Enter topic (e.g. AI in healthcare)"
              className="border p-3 rounded w-full"
              value={aiTopic}
              onChange={(e) => setAiTopic(e.target.value)}
            />

            <button
              type="button"
              onClick={generateAI}
              className="bg-black text-white px-6 rounded"
            >
              {aiLoading ? "Generating..." : "Generate"}
            </button>
          </div>
        </div> */}

        {/* TITLE */}
        <input
          className="w-full border p-3 rounded"
          placeholder="Blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* EDITOR */}
        <Editor value={content} onChange={setContent} />

        {/* SCHEDULE */}
        <div>
          <label className="block mb-2 font-medium">
            Schedule publish
          </label>
          <input
            type="datetime-local"
            className="border p-2 rounded"
            value={publishDate}
            onChange={(e) => setPublishDate(e.target.value)}
          />
        </div>

        {/* SEO */}
        <div className="space-y-3">
          <h3 className="font-semibold">SEO Settings</h3>

          <input
            placeholder="SEO Title"
            className="w-full border p-3 rounded"
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
          />

          <textarea
            placeholder="Meta description"
            className="w-full border p-3 rounded"
            value={seoDesc}
            onChange={(e) => setSeoDesc(e.target.value)}
          />

          <input
            placeholder="Tags (comma separated)"
            className="w-full border p-3 rounded"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-6 py-3 rounded"
          >
            {editMode ? "Update" : "Publish"}
          </button>

          <button
            onClick={() => router.push("/admin/blog")}
            className="bg-gray-200 px-6 py-3 rounded"
          >
            Cancel
          </button>
            <button
              type="button"
              onClick={generateAI}
              className="bg-black text-white px-6 rounded"
            >
              {aiLoading ? "Generating..." : "Generate"}
            </button>
        </div>

      </div>
    </div>
  );
}
