// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
    trim: true,
  },

  password: {
    type: String,
    default: '',
  },

  avatar: {
  type: String,
  default: "", // optional: fallback/default avatar path
},

  skillLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: null, // not required at Google login
  },

  language: {
    type: String,
    default: null,
  },

  about: {
  type: [String],
  default: [],
},

  preferredLanguages: {
    type: [String],
    default: [], // ✅ always an array
  },

  isProfileComplete: {
    type: Boolean,
    default: false,
  },

  streak: {
    type: Number,
    default: 0,
  },

  rating: {
    type: Number,
    default: 0,
  },

  sessionsCompleted: {
    type: Number,
    default: 0,
  },

  isOnline: {
    type: Boolean,
    default: false,
  },

  lastMatchedUserIds: {
    type: [String],
    default: [],
  },
}, {
  timestamps: true,
});

export default mongoose.model('User', userSchema);