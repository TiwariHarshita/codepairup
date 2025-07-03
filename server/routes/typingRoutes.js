// routes/typingRoutes.js
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import User from '../models/User.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/pair", protect, async (req, res) => {
  const currentUserId = req.user.id;

  try {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) return res.status(404).json({ message: "User not found" });

    const candidates = await User.find({
      _id: { $ne: currentUserId },
      isOnline: true,
    });

    if (candidates.length === 0) {
      return res.status(404).json({ message: "No typing opponents available" });
    }

    const match = candidates[Math.floor(Math.random() * candidates.length)];

    const roomId = uuidv4(); // generate random room ID

    return res.status(200).json({
      message: "Typing match found",
      matchUser: {
        id: match._id,
        name: match.name,
        email: match.email,
        language: match.language,
        skillLevel: match.skillLevel,
      },
      roomId,
    });
  } catch (err) {
    console.error("Typing match error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;