// server/routes/typingRoutes.js
import express from "express";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import User from "../models/User.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

export const sharedWordsMap = new Map(); 
export const roomMap = new Map();        
const waitingUsers = [];                 
const fetchWords = async (count = 50) => {
  const res = await axios.get(`https://random-word-api.vercel.app/api?words=${count}`);
  return res.data;
};

router.post("/pair", protect, async (req, res) => {
  const currentUserId = req.user.id;

  try {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) return res.status(404).json({ message: "User not found" });

    currentUser.isBusy = true;
    currentUser.sessionType = "typing";
    await currentUser.save();

    if (roomMap.has(currentUserId)) {
      const existingRoomId = roomMap.get(currentUserId);
      const words = sharedWordsMap.get(existingRoomId) || [];

      const opponentEntry = [...roomMap.entries()].find(
        ([uid, rid]) => uid !== currentUserId && rid === existingRoomId
      );
      const opponentId = opponentEntry?.[0];
      const opponent = opponentId ? await User.findById(opponentId) : null;

      if (opponent) {
        opponent.isBusy = true;
        opponent.sessionType = "typing";
        await opponent.save();
      }


      return res.status(200).json({
        message: "Rejoined existing room",
        roomId: existingRoomId,
        matchUser: opponent ? {
          id: opponent._id,
          name: opponent.name,
          skillLevel: opponent.skillLevel,
        } : null,
        words,
      });
    }

    // Try to pair with someone else
    const opponent = waitingUsers.find(u => u._id.toString() !== currentUserId);

    if (opponent) {
      const roomId = uuidv4();
      const words = await fetchWords(50);

      sharedWordsMap.set(roomId, words);
      roomMap.set(currentUserId, roomId);
      roomMap.set(opponent._id.toString(), roomId);

       const updatedOpponent = await User.findById(opponent._id);
      if (updatedOpponent) {
        updatedOpponent.isBusy = true;
        updatedOpponent.sessionType = "typing";
        await updatedOpponent.save();
      }

       await currentUser.save();

      const idx = waitingUsers.findIndex(u => u._id.toString() === opponent._id.toString());
      if (idx !== -1) waitingUsers.splice(idx, 1);

      return res.status(200).json({
        message: "Typing match found",
        roomId,
        matchUser: {
          id: opponent._id,
          name: opponent.name,
          skillLevel: opponent.skillLevel,
        },
        words,
      });
    } else {
     
      if (!waitingUsers.some(u => u._id.toString() === currentUserId)) {
        waitingUsers.push(currentUser);
        console.log("⏳ User", currentUser.name, "added to waiting queue");
      }
      return res.status(202).json({ message: "Waiting for opponent..." });
    }
  } catch (err) {
    console.error("❌ Match error:", err);
    await User.findByIdAndUpdate(currentUserId, {
      isBusy: false,
      sessionType: null,
    });
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;