const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  prompt: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: String, required: true },
  marks: { type: Number, default: 1 },
});

const examSchema = new mongoose.Schema({
  title: { type: String, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  subject: { type: String, required: true },
  durationMinutes: { type: Number, default: 45 },
  questions: [questionSchema],
  results: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      score: Number,
      completedAt: Date,
      answers: [{ questionId: mongoose.Schema.Types.ObjectId, answer: String }],
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Exam', examSchema);