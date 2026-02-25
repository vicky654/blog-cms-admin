import Image from "next/image";

async function getBlog(slug: string) {
  const res = await fetch(`http://localhost:5000/api/blog/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;

  const data = await res.json();
  if (!data || !data.title) return null;

  return data;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const blog = await getBlog(params.slug);

  if (!blog) {
    return {
      title: "Blog not found",
    };
  }

  return {
    title: blog.seoTitle || blog.title,
    description: blog.seoDescription || blog.title,
    openGraph: {
      title: blog.seoTitle || blog.title,
      description: blog.seoDescription || blog.title,
      images: [
        blog.coverImage ||
          "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      ],
    },
  };
}

export default async function BlogDetail({
  params,
}: {
  params: { slug: string };
}) {
  const blog = await getBlog(params.slug);

  if (!blog) {
    return (
      <div className="p-20 text-center text-gray-500">
        Blog not found
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-20 px-6">

      {/* TITLE */}
      <h1 className="text-4xl font-bold mb-6 text-gray-900">
        {blog.title}
      </h1>

      {/* DATE */}
      {blog.publishDate && (
        <p className="text-sm text-gray-400 mb-8">
          Published on{" "}
          {new Date(blog.publishDate).toLocaleDateString()}
        </p>
      )}

      {/* IMAGE */}
      <Image
        src={
          blog.coverImage ||
          "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
        }
        alt={blog.title}
        width={900}
        height={400}
        className="rounded-xl mb-10"
      />

      {/* CONTENT */}
      <div
        className="prose max-w-none text-gray-800"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

      {/* TAGS */}
      {blog.tags && blog.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2">
          {blog.tags.map((t: string, i: number) => (
            <span
              key={i}
              className="bg-gray-100 px-3 py-1 rounded-full text-sm"
            >
              #{t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
