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
  default: "", 
},


  about: {
  type: [String],
  default: [],
},

  preferredLanguages: {
    type: [String],
    default: [], 
  },

  isProfileComplete: {
    type: Boolean,
    default: false,
  },

 currentStreak: {
    type: Number,
    default: 0,
  },
  longestStreak: {
    type: Number,
    default: 0,
  },
  lastLoginDate: {
    type: String, 
    default: null,
  },
  pairedDates: {
    type: [String], 
    default: [],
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

  isBusy: {
    type: Boolean,
    default: false,
  },

  sessionType: {
    type: [String],
    enum: ["typing", "code"], 
    default: null 
  },

  lastMatchedUserIds: {
    type: [String],
    default: [],
  },
  streakUpdatedToday: {
  type: Boolean,
  default: false,
},

profile: {
    vibePlaylist: String,
    techStack: String,
    learningFocus: String,
    funFact: String,
    aestheticImages: [String], // base64 images
  },

}, {
  timestamps: true,
});

export default mongoose.model('User', userSchema);