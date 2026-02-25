const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Get messages between two users
router.get('/:userId', async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { senderId: req.params.userId },
        { receiverId: req.params.userId }
      ]
    }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get conversation between two specific users
router.get('/:userId1/:userId2', async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { senderId: req.params.userId1, receiverId: req.params.userId2 },
        { senderId: req.params.userId2, receiverId: req.params.userId1 }
      ]
    }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Send message
router.post('/', async (req, res) => {
  const message = new Message({
    text: req.body.text,
    senderId: req.body.senderId,
    receiverId: req.body.receiverId
  });

  try {
    const User = require('../models/User');
    const sender = await User.findById(req.body.senderId);
    const isFriend = sender.friends.some(f => f.toString() === req.body.receiverId);
    
    if (!isFriend) {
      return res.status(403).json({ message: 'Not friends' });
    }

    const newMessage = await message.save();
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
