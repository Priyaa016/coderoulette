const express = require("express");
const router = express.Router();
const Participant = require("../models/Participant");

router.get("/", async (req, res) => {
  try {
    const list = await Participant.find().sort({ score: -1 }).limit(50);
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
