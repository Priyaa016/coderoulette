const express = require("express");
const serverless = require("serverless-http");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("../utils/db");
const participantsRoutes = require("../routes/participants");
const quizRoutes = require("../routes/quiz");
const leaderboardRoutes = require("../routes/leaderboard");

const app = express();
app.use(cors());
app.use(express.json());

// Health check
app.get("/api/hello", (req, res) => res.json({ message: "ok" }));

// Mount routers
app.use("/api/participants", participantsRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

let dbConnected = false;
async function ensureDB() {
  if (!dbConnected) {
    await connectDB();
    dbConnected = true;
  }
}

const handler = serverless(app);

module.exports = async (req, res) => {
  try {
    await ensureDB();
    return handler(req, res);
  } catch (err) {
    console.error("Handler error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
