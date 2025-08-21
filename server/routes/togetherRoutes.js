// backend/routes/togetherRoute.js
import express from "express";
import fs from "fs";
import path from "path";
const router = express.Router();

const questionsPath = path.resolve("data", "cleaned_problems.json");

router.get("/random-question", (req, res) => {
  try {
    const raw = fs.readFileSync(questionsPath, "utf-8");
    const questions = JSON.parse(raw);
    const random = questions[Math.floor(Math.random() * questions.length)];
    res.json(random);
  } catch (err) {
    res.status(500).json({ message: "Failed to load question" });
  }
});  

export default router;