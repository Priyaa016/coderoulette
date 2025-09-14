const express = require("express");
const router = express.Router();
const Participant = require("../models/Participant");

// Register a participant
router.post("/register", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Missing name or email" });

    let participant = await Participant.findOne({ email });
    if (!participant) {
      participant = new Participant({ name, email, score: 0 });
      await participant.save();
    }

    res.json(participant);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Save spin result
router.post("/spin", async (req, res) => {
  try {
    const { participantId, result } = req.body;
    if (!participantId || !result) return res.status(400).json({ error: "Missing fields" });

    const participant = await Participant.findById(participantId);
    if (!participant) return res.status(404).json({ error: "Participant not found" });

    participant.lastSpin = result;
    await participant.save();

    res.json({ message: "Spin saved", result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
