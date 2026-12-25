
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const knowledge = [];

app.get("/", (req, res) => {
  res.json({
    name: "NINI AI",
    status: "online",
    message: "Hello! I am NINI AI."
  });
});

// افزودن سؤال و جواب اختصاصی
app.post("/admin/knowledge", (req, res) => {
  const { question, answer } = req.body;

  if (!question || !answer) {
    return res.status(400).json({
      error: "Question and answer are required"
    });
  }

  knowledge.push({ question, answer });

  res.json({
    success: true,
    message: "Knowledge added successfully"
  });
});

// پرسش از نی‌نی
app.post("/chat", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({
      error: "Message is required"
    });
  }

  const found = knowledge.find(item =>
    item.question.trim().toLowerCase() ===
    message.trim().toLowerCase()
  );

  if (found) {
    return res.json({ reply: found.answer });
  }

  res.json({
    reply: "سلام! من نی‌نی هستم. برای پاسخ به این سؤال به موتور هوش مصنوعی آنلاین نیاز دارم."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`NINI AI running on port ${PORT}`);
});
