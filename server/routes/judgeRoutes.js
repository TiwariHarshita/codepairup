// server/routes/judgeRoutes.js
import express from "express";
import axios from "axios";
const router = express.Router();

const JUDGE0_URL = "https://judge0-ce.p.rapidapi.com/submissions";
const API_KEY = process.env.JUDGE0_API_KEY; // 💡 get your free key from RapidAPI

const headers = {
  "Content-Type": "application/json",
  "X-RapidAPI-Key": API_KEY,
  "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com"
};

// POST /api/judge/run
router.post("/run", async (req, res) => {
  const { language_id, source_code, stdin } = req.body;
  try {
    const { data } = await axios.post(
      JUDGE0_URL + "?base64_encoded=false&wait=true",
      { language_id, source_code, stdin },
      { headers }
    );
    res.json(data);
  } catch (error) {
    console.error("Judge0 Error:", error.message);
    res.status(500).json({ error: "Execution failed" });
  }
});

export default router;