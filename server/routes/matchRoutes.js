// routes/matchRoutes.js
import express from 'express';
import User from '../models/User.js';
import protect from '../middleware/authMiddleware.js';
import axios from 'axios';
import * as cheerio from 'cheerio';
const router = express.Router();
import { pairTogetherRoom } from "../controllers/matchControllers.js";


const waitingUsers = [];

router.post('/pair', protect, async (req, res) => {
  const currentUserId = req.user.id;

  try {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) return res.status(404).json({ message: 'User not found' });

    
    currentUser.isBusy = true;
    currentUser.sessionType = "code";
    await currentUser.save();

    
    const opponent = waitingUsers.find(u => u._id.toString() !== currentUserId);

    if (opponent) {
     
      const idx = waitingUsers.findIndex(u => u._id.toString() === opponent._id.toString());
      if (idx !== -1) waitingUsers.splice(idx, 1);

     
      const updatedOpponent = await User.findById(opponent._id);
      if (updatedOpponent) {
        updatedOpponent.isBusy = true;
        updatedOpponent.sessionType = "code";
        await updatedOpponent.save();
      }

      
      await User.findByIdAndUpdate(currentUserId, {
        $addToSet: { lastMatchedUserIds: updatedOpponent._id }
      });
      await User.findByIdAndUpdate(updatedOpponent._id, {
        $addToSet: { lastMatchedUserIds: currentUserId }
      });

      const sortedIds = [currentUserId, updatedOpponent._id].sort();
      const roomId = `${sortedIds[0]}-${sortedIds[1]}`;

      return res.status(200).json({
        message: 'Match found',
        matchUser: {
          id: updatedOpponent._id,
          name: updatedOpponent.name,
          email: updatedOpponent.email,
          skillLevel: updatedOpponent.skillLevel,
          preferredLanguages: updatedOpponent.preferredLanguages,
          avatar: updatedOpponent.avatar,
        },
        roomId,
      });
    }

    if (!waitingUsers.some(u => u._id.toString() === currentUserId)) {
      waitingUsers.push(currentUser);
      console.log("⏳ Added to waiting room:", currentUser.name);
    }

    return res.status(202).json({ message: 'Waiting for a match...' });

  } catch (err) {
    console.error("❌ Match error:", err);

    await User.findByIdAndUpdate(currentUserId, {
      isBusy: false,
      sessionType: null,
    });

    return res.status(500).json({ message: 'Pairing failed', error: err.message });
  }
});
router.post("/together", protect, pairTogetherRoom);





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