const mongoose = require("mongoose");

const QuizQuestionSchema = new mongoose.Schema({
  round: { type: Number, default: 1 },
  question: { type: String, required: true },
  options: { type: [String], default: [] },
  answer: { type: String, required: true },
  points: { type: Number, default: 10 }
});

module.exports = mongoose.models.QuizQuestion || mongoose.model("QuizQuestion", QuizQuestionSchema);
