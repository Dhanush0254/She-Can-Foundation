const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Submission = require('../models/Submission');
const authMiddleware = require('../middleware/auth');

// @route   POST /api/admin/login
// @desc    Admin login
// @access  Public
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

  if (username !== adminUsername || password !== adminPassword) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Create token
  const payload = {
    admin: {
      username: adminUsername
    }
  };

  jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: '10h' },
    (err, token) => {
      if (err) throw err;
      res.json({ token });
    }
  );
});

// @route   GET /api/admin/submissions
// @desc    Get all submissions
// @access  Private (Admin)
router.get('/submissions', authMiddleware, async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ submittedAt: -1 });
    res.json(submissions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error while fetching submissions' });
  }
});

// @route   DELETE /api/admin/submissions/:id
// @desc    Delete a submission
// @access  Private (Admin)
router.delete('/submissions/:id', authMiddleware, async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    await submission.deleteOne();
    res.json({ message: 'Submission removed successfully' });
  } catch (err) {
    console.error(err);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Submission not found' });
    }
    res.status(500).json({ message: 'Server error while deleting submission' });
  }
});

module.exports = router;
