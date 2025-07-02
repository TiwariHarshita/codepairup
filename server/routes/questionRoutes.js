// routes/questionRoutes.js
import express from 'express';

const router = express.Router();

const questions = [
  {
    title: "Two Sum",
    description: "Given an array of integers, return indices of the two numbers such that they add up to a specific target.",
  },
  {
    title: "Reverse String",
    description: "Write a function that reverses a string. The input string is given as an array of characters.",
  },
];

router.get('/random', (req, res) => {
  const random = questions[Math.floor(Math.random() * questions.length)];
  res.json(random);
});

export default router;