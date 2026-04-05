const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Course = require('./models/Course');
const Exam = require('./models/Exam');

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const adminEmail = 'admin@omega.com';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const password = 'Admin123!';
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    await User.create({
      name: 'Omega Admin',
      email: adminEmail,
      password: hashed,
      role: 'admin',
    });
    console.log('Admin user created:', adminEmail, 'password:', password);
  }

  const existingCourse = await Course.findOne({ title: 'AI-driven Mathematics' });
  if (!existingCourse) {
    const course = await Course.create({
      title: 'AI-driven Mathematics',
      subject: 'Mathematics',
      description: 'Smart learning paths for secondary Maths and JAMB practice.',
      level: 'Senior',
      tags: ['AI', 'Maths', 'JAMB'],
    });
    await Exam.create({
      title: 'Mathematics Diagnostic Test',
      course: course._id,
      subject: 'Mathematics',
      durationMinutes: 30,
      questions: [
        {
          prompt: 'What is the derivative of x^2?',
          options: ['2x', 'x', 'x^2', '2'],
          correctAnswer: '2x',
          marks: 1,
        },
        {
          prompt: 'Solve: 3x + 6 = 0',
          options: ['-2', '2', '0', '6'],
          correctAnswer: '-2',
          marks: 1,
        },
      ],
    });
    console.log('Sample course and exam created.');
  }

  await mongoose.disconnect();
  console.log('Seeding complete.');
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});