import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

const isProfileComplete = (user) => user.skillLevel && user.language;

// Google login/signup
router.post('/google-login', async (req, res) => {
  const { name, email, avatar } = req.body;

  try {
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        avatar,
        password: '',
        isProfileComplete: false,
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar || '',
        isProfileComplete: isProfileComplete(user),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Google login failed' });
  }
});

// ✅ Profile update (onboarding form submission)
router.post('/update-user', async (req, res) => {
  const { formData } = req.body;

  try {
    // Read token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    Object.assign(user, formData, { isProfileComplete: true });
    await user.save();

    res.status(200).json({
      message: 'User updated',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        isProfileComplete: true,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Update failed', error: err.message });
  }
});

export default router;