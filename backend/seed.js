
require("dotenv").config();
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: Number, required: true }
});

const Question = mongoose.model("Question", questionSchema);

const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
    correctAnswer: 0
  },
  {
    question: "Which language is used to style web pages?",
    options: ["JavaScript", "CSS", "HTML", "Python"],
    correctAnswer: 1
  },
  {
    question: "Which language makes web pages interactive?",
    options: ["SQL", "CSS", "JavaScript", "XML"],
    correctAnswer: 2
  },
  {
    question: "Which HTML tag creates a hyperlink?",
    options: ["<link>", "<href>", "<url>", "<a>"],
    correctAnswer: 3
  },
  {
    question: "Which HTML tag displays an image?",
    options: ["<img>", "<image>", "<picturetext>", "<src>"],
    correctAnswer: 0
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-style", "color", "text-size", "background"],
    correctAnswer: 1
  },
  {
    question: "Which CSS property changes the background color?",
    options: ["font-color", "text-color", "background-color", "color-background"],
    correctAnswer: 2
  },
  {
    question: "Which symbol is used for an ID selector in CSS?",
    options: [".", "*", "@", "#"],
    correctAnswer: 3
  },
  {
    question: "Which symbol is used for a class selector in CSS?",
    options: [".", "#", "&", "$"],
    correctAnswer: 0
  },
  {
    question: "Which HTML tag creates an ordered list?",
    options: ["<ul>", "<ol>", "<li>", "<list>"],
    correctAnswer: 1
  },
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    options: ["varonly", "define", "let", "dim"],
    correctAnswer: 2
  },
  {
    question: "Which JavaScript method displays a message in the console?",
    options: ["print()", "display()", "write()", "console.log()"],
    correctAnswer: 3
  },
  {
    question: "Which operator checks strict equality in JavaScript?",
    options: ["===", "=", "!=", "=="],
    correctAnswer: 0
  },
  {
    question: "Which method adds an item to the end of an array?",
    options: ["pop()", "push()", "shift()", "join()"],
    correctAnswer: 1
  },
  {
    question: "Which method removes the last item from an array?",
    options: ["shift()", "remove()", "pop()", "delete()"],
    correctAnswer: 2
  },
  {
    question: "Which JavaScript keyword is used to define a function?",
    options: ["method", "func", "create", "function"],
    correctAnswer: 3
  },
  {
    question: "What does JSON stand for?",
    options: ["JavaScript Object Notation", "Java Source Open Network", "Java Standard Object Name", "Joined Script Object Notation"],
    correctAnswer: 0
  },
  {
    question: "Which method converts JSON text into a JavaScript object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
    correctAnswer: 1
  },
  {
    question: "Which method converts a JavaScript object into JSON text?",
    options: ["JSON.parse()", "JSON.object()", "JSON.stringify()", "JSON.toObject()"],
    correctAnswer: 2
  },
  {
    question: "Which React library is used to build user interfaces?",
    options: ["Express", "MongoDB", "Node", "React"],
    correctAnswer: 3
  },
  {
    question: "Which React hook manages component state?",
    options: ["useState", "useRoute", "useFetch", "useStyle"],
    correctAnswer: 0
  },
  {
    question: "Which React hook is used for side effects?",
    options: ["useState", "useEffect", "useClass", "useHTML"],
    correctAnswer: 1
  },
  {
    question: "What is JSX?",
    options: ["A database", "A CSS framework", "A syntax extension for JavaScript", "A server"],
    correctAnswer: 2
  },
  {
    question: "Which prop is used to uniquely identify list items in React?",
    options: ["idvalue", "indexOnly", "name", "key"],
    correctAnswer: 3
  },
  {
    question: "What is the purpose of React props?",
    options: ["Pass data to components", "Create a database", "Style the browser", "Start a server"],
    correctAnswer: 0
  },
  {
    question: "Which command creates a new Vite project?",
    options: ["npm create react", "npm create vite@latest", "node create vite", "npm install vite-project"],
    correctAnswer: 1
  },
  {
    question: "Which command starts a Vite development server?",
    options: ["npm start vite", "node dev", "npm run dev", "vite start server"],
    correctAnswer: 2
  },
  {
    question: "Which tool is commonly used for routing in React?",
    options: ["Mongo Router", "Express Route", "Node Router", "React Router"],
    correctAnswer: 3
  },
  {
    question: "What is Node.js?",
    options: ["A JavaScript runtime", "A CSS library", "A database", "An HTML editor"],
    correctAnswer: 0
  },
  {
    question: "Which framework is commonly used with Node.js to build APIs?",
    options: ["React", "Express", "Bootstrap", "Vue"],
    correctAnswer: 1
  },
  {
    question: "Which HTTP method is commonly used to retrieve data?",
    options: ["POST", "DELETE", "GET", "PATCH"],
    correctAnswer: 2
  },
  {
    question: "Which HTTP method is commonly used to create data?",
    options: ["GET", "HEAD", "OPTIONS", "POST"],
    correctAnswer: 3
  },
  {
    question: "Which HTTP status code means OK?",
    options: ["200", "404", "500", "301"],
    correctAnswer: 0
  },
  {
    question: "Which HTTP status code means Not Found?",
    options: ["201", "404", "200", "503"],
    correctAnswer: 1
  },
  {
    question: "Which database does this quiz project use?",
    options: ["Redis", "Oracle", "MongoDB", "SQLite"],
    correctAnswer: 2
  },
  {
    question: "MongoDB stores records primarily as what?",
    options: ["Rows", "Tables", "Worksheets", "Documents"],
    correctAnswer: 3
  },
  {
    question: "Which command installs Node.js project dependencies?",
    options: ["npm install", "npm build", "npm updateall", "node install"],
    correctAnswer: 0
  },
  {
    question: "Which file lists Node.js project dependencies?",
    options: ["index.html", "package.json", "README.md", "app.css"],
    correctAnswer: 1
  },
  {
    question: "Which Git command uploads local commits to a remote repository?",
    options: ["git pull", "git init", "git push", "git clone"],
    correctAnswer: 2
  },
  {
    question: "Which Git command downloads and integrates remote changes?",
    options: ["git add", "git commit", "git push", "git pull"],
    correctAnswer: 3
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    let added = 0;

    for (const question of questions) {
      const result = await Question.updateOne(
        { question: question.question },
        { $setOnInsert: question },
        { upsert: true }
      );

      if (result.upsertedCount === 1) {
        added++;
      }
    }

    const total = await Question.countDocuments();

    console.log(`Added ${added} new questions.`);
    console.log(`Total questions in database: ${total}`);
  } catch (error) {
    console.error("Seed error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
