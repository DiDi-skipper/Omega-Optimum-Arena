const express = require('express');
const Course = require('../models/Course');
const { auth, roleAuth } = require('../middleware/auth');

const router = express.Router();

// Get all courses
router.get('/', auth, async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Create a course (teacher/admin)
router.post('/', auth, roleAuth(['teacher', 'admin']), async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;