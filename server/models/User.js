import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  avatar: String,
  password: String,
  skillLevel: String,
  language: String,
  interests: [String],
  preferredLanguages: [String],
  isProfileComplete: { type: Boolean, default: false },
  streak: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  sessionsCompleted: { type: Number, default: 0 },
  isOnline: { type: Boolean, default: false },
  lastMatchedUserIds: [String],
}, { timestamps: true });

export default mongoose.model('User', userSchema);
