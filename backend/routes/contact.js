const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');

// @route   POST /api/contact
// @desc    Submit a contact form
// @access  Public
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please enter all fields' });
  }

  // Basic email validation
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Please provide a valid email address' });
  }

  try {
    const newSubmission = new Submission({
      name,
      email,
      message
    });

    const savedSubmission = await newSubmission.save();
    res.status(201).json({ message: 'Form Submitted Successfully 🎉', submission: savedSubmission });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while submitting form' });
  }
});

module.exports = router;
