// routes/matchRoutes.js
import express from 'express';
import User from '../models/User.js';
import protect from '../middleware/authMiddleware.js';
import axios from 'axios';
import * as cheerio from 'cheerio'; // ✅ Correct syntax for named exports
const router = express.Router();
import { pairTogetherRoom } from "../controllers/matchControllers.js";
// 🔁 POST /api/match/pair
router.post('/pair', protect, async (req, res) => {
  const currentUserId = req.user.id;

  try {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) return res.status(404).json({ message: 'User not found' });

    // 🔍 Get online users except current user and previous matches
    const candidates = await User.find({
  _id: { $ne: currentUserId },
  isOnline: true
});

    if (candidates.length === 0) {
      return res.status(404).json({ message: 'No available matches at the moment' });
    }

    // 🎯 Randomly pick one from candidates
    const randomIndex = Math.floor(Math.random() * candidates.length);
    const match = candidates[randomIndex];

    // ♻️ Update lastMatchedUserIds for both
    await User.findByIdAndUpdate(currentUserId, {
      $addToSet: { lastMatchedUserIds: match._id }
    });

    await User.findByIdAndUpdate(match._id, {
      $addToSet: { lastMatchedUserIds: currentUserId }
    });

    const sortedIds = [currentUserId, match._id].sort();
const roomId = `${sortedIds[0]}-${sortedIds[1]}`;

    return res.status(200).json({
      message: 'Match found',
      matchUser: {
        id: match._id,
        name: match.name,
        email: match.email,
        skillLevel: match.skillLevel,
        language: match.language,
      },
      roomId,
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Pairing failed', error: err.message });
  }
});
router.post("/together", protect, pairTogetherRoom); // ✅ Add this line


// GET /api/match/random-question
// GET /api/match/random-question?min=800&max=1200
// GET /api/match/random-question


router.get("/random-question", async (req, res) => {
  try {
    const { min = 800, max = 2000 } = req.query;

    // Step 1: Fetch problem list
    const problemSetRes = await axios.get("https://codeforces.com/api/problemset.problems");
    const allProblems = problemSetRes.data.result.problems;

    // Step 2: Filter by difficulty
    const filtered = allProblems.filter(
      (q) =>
        q.rating &&
        q.rating >= parseInt(min) &&
        q.rating <= parseInt(max) &&
        q.contestId &&
        q.index
    );

    // Step 3: Pick random
    const random = filtered[Math.floor(Math.random() * filtered.length)];
    const contestId = random.contestId;
    const index = random.index;
    const url = `https://codeforces.com/problemset/problem/${contestId}/${index}`;

    // Step 4: Scrape actual question page
    const htmlRes = await axios.get(url, {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Connection": "keep-alive",
    "Upgrade-Insecure-Requests": "1",
    "Cache-Control": "max-age=0"
  }
});
    const $ = cheerio.load(htmlRes.data);

    const title = $(".problem-statement .title").first().text();
    const statementHtml = $(".problem-statement").html();

    res.json({
      title,
      html: statementHtml,
      url,
    });
  } catch (err) {
    console.error("Codeforces scrape error:", err);
    res.status(500).json({ message: "Failed to fetch question" });
  }
});
export default router;