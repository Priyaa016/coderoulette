const mongoose = require("mongoose");

const ParticipantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  score: { type: Number, default: 0 },
  lastSpin: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Participant || mongoose.model("Participant", ParticipantSchema);
