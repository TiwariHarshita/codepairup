import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js"; 

dotenv.config();
const app = express();


const allowedOrigin = "http://localhost:5173"; // Frontend dev origin

app.use(cors({
  origin: allowedOrigin,
  credentials: true, // Important if you're using cookies or secure tokens
}));

app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("CodePairUp backend running ✅");
});

// Start
connectDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`🚀 Server running on http://localhost:${process.env.PORT}`);
  });
});