require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173","https://online-quiz-app-neon.vercel.app/")
  .split(",")
  .map((origin) => origin.trim());

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  }
}));

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true }
});

const resultSchema = new mongoose.Schema({
  playerName: { type: String, required: true, trim: true },
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  percentage: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Question = mongoose.model("Question", questionSchema);
const Result = mongoose.model("Result", resultSchema);

app.get("/", (req, res) => {
  res.json({ message: "Online Quiz API is running" });
});

app.get("/api/questions", async (req, res) => {
  try {
    const questions = await Question.find().select("-correctAnswer");
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: "Could not load questions" });
  }
});

app.post("/api/results", async (req, res) => {
  try {
    const { playerName, answers } = req.body;
    if (!playerName || !Array.isArray(answers)) {
      return res.status(400).json({ message: "Name and answers are required" });
    }

    const questions = await Question.find();
    if (!questions.length) {
      return res.status(400).json({ message: "No quiz questions found. Run npm run seed." });
    }

    let score = 0;
    questions.forEach((question, index) => {
      if (Number(answers[index]) === question.correctAnswer) score += 1;
    });

    const total = questions.length;
    const percentage = Math.round((score / total) * 100);
    const result = await Result.create({
      playerName: playerName.trim().slice(0, 60),
      score,
      total,
      percentage
    });

    res.status(201).json({
      message: "Quiz submitted successfully",
      result: {
        playerName: result.playerName,
        score: result.score,
        total: result.total,
        percentage: result.percentage
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Could not save quiz result" });
  }
});

app.get("/api/results", async (req, res) => {
  try {
    const results = await Result.find().sort({ createdAt: -1 }).limit(10);
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Could not load results" });
  }
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
