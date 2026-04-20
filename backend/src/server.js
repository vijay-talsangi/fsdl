import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Student from "./models/Student.js";

const app = express();
const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/student_app";

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/students", async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch students." });
  }
});

app.post("/api/students", async (req, res) => {
  const { name, email, course } = req.body ?? {};

  if (!name?.trim() || !email?.trim() || !course?.trim()) {
    return res.status(400).json({
      message: "Name, email, and department are required.",
    });
  }

  try {
    const student = await Student.create({
      name: name.trim(),
      email: email.trim(),
      course: course.trim(),
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Failed to save student." });
  }
});

async function startServer() {
  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");

    app.listen(port, () => {
      console.log(`Backend running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Server startup failed", error);
    process.exit(1);
  }
}

startServer();