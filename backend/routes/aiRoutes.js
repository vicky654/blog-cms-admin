const express = require("express");
const router = express.Router();
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/generate-blog", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "Topic required" });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `Write an SEO optimized blog about: ${topic}.
      
Return JSON:
{
"title": "",
"content": "<h2>...</h2>",
"seoTitle": "",
"seoDescriptionssssss": "",
"tags": []
}`
    });

    const text = response.output[0].content[0].text;

    res.json(JSON.parse(text));
  } catch (err) {
    console.log("AI ERROR:", err.message);
    res.status(500).json({ error: "AI failed", details: err.message });
  }
});

module.exports = router;
