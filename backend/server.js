const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const aiRoutes = require("./routes/aiRoutes");



const blogRoutes = require("./routes/blogRoutes");
const contactRoutes = require("./routes/contactRoutes");


const app = express();

app.use(cors());
app.use(express.json());

// 👉 ADD THIS LINE
app.use("/api/blog", blogRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/ai", aiRoutes);


app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
