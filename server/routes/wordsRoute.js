import express from "express";
import axios from "axios";
const router = express.Router();

router.get("/words", async (req, res) => {
  const count = parseInt(req.query.count) || 50;
  try {
    const response = await axios.get(`https://random-word-api.herokuapp.com/word?number=${count}`);
    res.json({ words: response.data });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch words" });
  }
});

export default router;