const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-__v');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create user
router.post('/', async (req, res) => {
  const user = new User({
    name: req.body.name,
    email: req.body.email,
    bio: req.body.bio
  });

  try {
    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update user status
router.patch('/:id/status', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update user profile
router.patch('/:id', async (req, res) => {
  try {
    const { name, email, bio } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, bio },
      { new: true }
    );
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Send connection request
router.post('/:id/connect', async (req, res) => {
  try {
    const { targetUserId } = req.body;
    const sender = await User.findById(req.params.id);
    const receiver = await User.findById(targetUserId);
    
    // Check if receiver already sent request to sender (mutual)
    if (receiver.sentRequests.includes(req.params.id)) {
      // Make them friends
      await User.findByIdAndUpdate(req.params.id, {
        $pull: { receivedRequests: targetUserId },
        $addToSet: { friends: targetUserId }
      });
      await User.findByIdAndUpdate(targetUserId, {
        $pull: { sentRequests: req.params.id },
        $addToSet: { friends: req.params.id }
      });
      return res.json({ message: 'Now friends' });
    }
    
    // Add to sent/received requests
    await User.findByIdAndUpdate(req.params.id, {
      $addToSet: { sentRequests: targetUserId }
    });
    await User.findByIdAndUpdate(targetUserId, {
      $addToSet: { receivedRequests: req.params.id }
    });
    res.json({ message: 'Request sent' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Cancel connection request
router.delete('/:id/cancel/:targetUserId', async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      $pull: { sentRequests: req.params.targetUserId }
    });
    await User.findByIdAndUpdate(req.params.targetUserId, {
      $pull: { receivedRequests: req.params.id }
    });
    res.json({ message: 'Request cancelled' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
