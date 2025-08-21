// server/routes/authRoutes.js
import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

const isProfileComplete = (user) =>
  !!user.skillLevel && Array.isArray(user.preferredLanguages) && user.preferredLanguages.length > 0;

// 1. Google login/signup
router.post('/google-login', async (req, res) => {
  const { name, email } = req.body;

  try {
    if (!email || !name) {
      return res.status(400).json({ message: "Missing name or email" });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        password: '', 
        isProfileComplete: false,
        isOnline: true,
        isBusy: false,
        sessionType : null
      });
    }
    else {
      user.isOnline = true;
      user.isBusy=false;
        user.sessionType= null;
      await user.save();
    }


    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });

    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isProfileComplete: user.isProfileComplete,
      },
    });
  } catch (err) {
    console.error("Google login failed:", err);
    return res.status(500).json({ message: 'Google login failed' });
  }
});

// 2. Update user from onboarding form
router.post('/update-user', async (req, res) => {
  const { formData } = req.body;

  try {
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
        isProfileComplete: true,
      },
    });
  } catch (err) {
    console.error("Update failed:", err);
    res.status(400).json({ message: 'Update failed', error: err.message });
  }
});

// 3. Refresh user from token
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.status(200).json(user);
  } catch (err) {
    console.error("Failed to get user:", err);
    res.status(500).json({ message: "Failed to get user" });
  }
});

export default router;