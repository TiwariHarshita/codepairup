// routes/matchRoutes.js
import express from 'express';
import User from '../models/User.js';
import protect from '../middleware/authMiddleware.js';
import axios from 'axios';
import * as cheerio from 'cheerio'; // ✅ Correct syntax for named exports
const router = express.Router();

// 🔁 POST /api/match/pair
router.post('/pair', protect, async (req, res) => {
  const currentUserId = req.user.id;

  try {
    const currentUser = await User.findById(currentUserId);
    if (!currentUser) return res.status(404).json({ message: 'User not found' });

    // 🔍 Get online users except current user and previous matches
    const candidates = await User.find({
      _id: { $ne: currentUserId, $nin: currentUser.lastMatchedUserIds || [] },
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

    const roomId = `${currentUserId}-${match._id}`;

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


// GET /api/match/random-question
router.get("/random-question", (req, res) => {
  const sampleQuestions = [
    {
      title: "Two Sum",
      description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    },
    {
      title: "Reverse a Linked List",
      description: "Reverse a singly linked list. Return the head of the reversed list.",
    },
    {
      title: "Valid Parentheses",
      description: "Determine if the input string is valid. An input string is valid if open brackets are closed by the same type of brackets.",
    },
    {
      title: "Merge Sorted Arrays",
      description: "You are given two sorted arrays. Merge them into a single sorted array.",
    },
    {
      title: "Find Duplicate Number",
      description: "Given an array of n+1 integers where each integer is between 1 and n inclusive, find the duplicate number.",
    },
  ];

  const random = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
  res.json(random);
});

export default router;