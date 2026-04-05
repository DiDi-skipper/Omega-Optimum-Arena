const express = require('express');
const Exam = require('../models/Exam');
const { auth, roleAuth } = require('../middleware/auth');

const router = express.Router();

// Get all exams
router.get('/', auth, async (req, res) => {
  try {
    const exams = await Exam.find().populate('course', 'title subject');
    const sanitized = exams.map((exam) => ({
      id: exam._id,
      title: exam.title,
      course: exam.course,
      subject: exam.subject,
      durationMinutes: exam.durationMinutes,
      questions: exam.questions.map((q) => ({
        id: q._id,
        prompt: q.prompt,
        options: q.options,
      })),
    }));
    res.json(sanitized);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create exam (teacher/admin)
router.post('/', auth, roleAuth(['teacher', 'admin']), async (req, res) => {
  try {
    const exam = new Exam(req.body);
    await exam.save();
    res.status(201).json(exam);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Submit exam answers
router.post('/submit/:id', auth, async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) return res.status(404).json({ msg: 'Exam not found' });

    const answers = req.body.answers || [];
    let score = 0;
    exam.questions.forEach((question) => {
      const answer = answers.find((item) => item.questionId === String(question._id));
      if (answer && answer.answer === question.correctAnswer) {
        score += question.marks;
      }
    });

    exam.results.push({
      user: req.user.id,
      score,
      completedAt: new Date(),
      answers,
    });
    await exam.save();

    res.json({ score, total: exam.questions.reduce((sum, q) => sum + q.marks, 0) });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;