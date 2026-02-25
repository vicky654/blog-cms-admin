const express = require("express");
const router = express.Router();
const Blog = require("../models/Blog");


// =============================
// AUTO PUBLISH SCHEDULED BLOGS
// =============================
const autoPublish = async () => {
  const now = new Date();

  await Blog.updateMany(
    { status: "scheduled", publishDate: { $lte: now } },
    { status: "published" }
  );
};


// =============================
// GET ALL BLOGS (ADMIN)
// =============================
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =============================
// GET BLOG BY ID (ADMIN)
// =============================
router.get("/id/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ error: "Not found" });

    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =============================
// GET PUBLIC BLOGS (ONLY PUBLISHED)
// =============================
router.get("/public/all", async (req, res) => {
  try {
    await autoPublish();

    const blogs = await Blog.find({ status: "published" })
      .sort({ publishDate: -1 });

    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =============================
// GET BLOG BY SLUG (PUBLIC)
// =============================
router.get("/:slug", async (req, res) => {
  try {
    await autoPublish();

    const blog = await Blog.findOne({
      slug: req.params.slug,
      status: "published"
    });

    if (!blog) {
      return res.status(404).json({ error: "Blog not found" });
    }

    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =============================
// CREATE BLOG
// =============================
router.post("/", async (req, res) => {
  try {
    const {
      title,
      content,
      publishDate,
      seoTitle,
      seoDescription,
      tags,
      coverImage
    } = req.body;

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    let status = "draft";

    if (publishDate) {
      const date = new Date(publishDate);
      status = date > new Date() ? "scheduled" : "published";
    }

    const blog = new Blog({
      title,
      content,
      slug,
      publishDate,
      status,
      seoTitle,
      seoDescription,
      tags,
      coverImage
    });

    await blog.save();
    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =============================
// UPDATE BLOG
// =============================
router.put("/:id", async (req, res) => {
  try {
    const {
      title,
      publishDate
    } = req.body;

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    let status = req.body.status || "draft";

    if (publishDate) {
      const date = new Date(publishDate);
      status = date > new Date() ? "scheduled" : "published";
    }

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        slug,
        status
      },
      { new: true }
    );

    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// =============================
// DELETE BLOG
// =============================
router.delete("/:id", async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
