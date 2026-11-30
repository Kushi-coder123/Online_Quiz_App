require("dotenv").config();
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  correctAnswer: Number
});
const Question = mongoose.model("Question", questionSchema);

const questions = [
  {
    question: "Which language is used to structure a web page?",
    options: ["HTML", "CSS", "Python", "SQL"],
    correctAnswer: 0
  },
  {
    question: "Which technology is used to style web pages?",
    options: ["Node.js", "CSS", "MongoDB", "Express"],
    correctAnswer: 1
  },
  {
    question: "React is primarily used to build what?",
    options: ["Databases", "User interfaces", "Operating systems", "Web servers"],
    correctAnswer: 1
  },
  {
    question: "Which database is a document-oriented NoSQL database?",
    options: ["MongoDB", "MySQL", "Oracle", "SQLite"],
    correctAnswer: 0
  },
  {
    question: "Which command starts a typical Vite development server?",
    options: ["npm start-server", "npm run dev", "node vite", "npm build"],
    correctAnswer: 1
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Question.deleteMany({});
    await Question.insertMany(questions);
    console.log(`Inserted ${questions.length} quiz questions.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
seed();
