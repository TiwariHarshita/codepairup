// server/controllers/matchController.js
import User from "../models/User.js";
import fs from "fs/promises";

export const pairTogetherRoom = async (req, res) => {
  const currentUserId = req.user.id;

  try {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) return res.status(404).json({ message: "User not found" });

    const candidates = await User.find({
      _id: { $ne: currentUserId },
      isOnline: true,
    });

    if (candidates.length === 0) {
      return res.status(404).json({ message: "No available users" });
    }

    const match = candidates[Math.floor(Math.random() * candidates.length)];

    const sortedIds = [currentUserId, match._id.toString()].sort();
    const roomId = `${sortedIds[0]}-${sortedIds[1]}`;

    // Fetch question ONCE to ensure consistency
    const data = await fs.readFile("cleaned_problems.json", "utf-8");
    const allQuestions = JSON.parse(data);
    const randomIndex = Math.floor(Math.random() * allQuestions.length);
    const question = allQuestions[randomIndex];

    // Send question to both users via socket.io
    req.io.to(roomId).emit("load-question", question);

    return res.status(200).json({
      message: "Match found",
      roomId,
      matchUser: {
        id: match._id,
        name: match.name,
        language: match.language,
      },
      question,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to pair", error: err.message });
  }
};