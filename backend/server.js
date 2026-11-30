
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());

// Allowed frontend URLs
const allowedOrigins = (
  process.env.CLIENT_URL ||
  "http://localhost:5173","https://online-quiz-app-neon.vercel.app"
)
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    }
  })
);

// Question schema
const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  options: [
    {
      type: String,
      required: true
    }
  ],
  correctAnswer: {
    type: Number,
    required: true
  }
});

// Quiz result schema
const resultSchema = new mongoose.Schema({
  playerName: {
    type: String,
    required: true,
    trim: true
  },
  score: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  percentage: {
    type: Number,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Question = mongoose.model("Question", questionSchema);
const Result = mongoose.model("Result", resultSchema);

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Online Quiz API is running"
  });
});

// Get 10 random questions
app.get("/api/questions", async (req, res) => {
  try {
    const questions = await Question.aggregate([
      {
        $sample: {
          size: 10
        }
      },
      {
        $project: {
          question: 1,
          options: 1
        }
      }
    ]);

    res.json(questions);
  } catch (error) {
    console.error("Questions error:", error.message);

    res.status(500).json({
      message: "Could not load questions"
    });
  }
});

// Submit quiz result
app.post("/api/results", async (req, res) => {
  try {
    const { playerName, answers, questionIds } = req.body;

    if (
      !playerName ||
      !Array.isArray(answers) ||
      !Array.isArray(questionIds) ||
      questionIds.length !== answers.length ||
      questionIds.length === 0
    ) {
      return res.status(400).json({
        message: "Player name, question IDs and answers are required"
      });
    }

    // Get only the questions used in this quiz
    const questions = await Question.find({
      _id: {
        $in: questionIds
      }
    });

    const questionMap = new Map(
      questions.map((question) => [
        question._id.toString(),
        question
      ])
    );

    let score = 0;

    questionIds.forEach((questionId, index) => {
      const question = questionMap.get(questionId);

      if (
        question &&
        Number(answers[index]) === question.correctAnswer
      ) {
        score++;
      }
    });

    const total = questionIds.length;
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
    console.error("Result error:", error.message);

    res.status(500).json({
      message: "Could not save quiz result"
    });
  }
});

// Get recent quiz results
app.get("/api/results", async (req, res) => {
  try {
    const results = await Result.find()
      .sort({ createdAt: -1 })
      .limit(10);

    res.json(results);
  } catch (error) {
    res.status(500).json({
      message: "Could not load results"
    });
  }
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5001;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
