const mongoose = require("mongoose");

const BlogSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    slug: String,

    status: {
      type: String,
      enum: ["draft", "scheduled", "published"],
      default: "draft",
    },

    publishDate: Date,

    seoTitle: String,
    seoDescription: String,
    tags: [String],
    coverImage: String,
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Blog ||
  mongoose.model("Blog", BlogSchema);
