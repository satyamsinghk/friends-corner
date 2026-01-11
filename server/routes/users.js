const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// @route   GET /api/users/search
// @desc    Search users by name
// @access  Private
router.get('/search', auth, async (req, res) => {
  try {
    const { q } = req.query;
    const users = await User.find({
      name: { $regex: q, $options: 'i' },
      _id: { $ne: req.user.id }
    }).select('name email profilePicture');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/users/friends
// @desc    Get user friends
// @access  Private
router.get('/friends', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('friends', 'name email profilePicture');
    res.json(user.friends);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/users/requests
// @desc    Get friend requests
// @access  Private
router.get('/requests', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('friendRequests', 'name email profilePicture');
    res.json(user.friendRequests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  const { name, bio, profilePicture } = req.body;
  const profileFields = {};
  if (name) profileFields.name = name;
  if (bio) profileFields.bio = bio;
  if (profilePicture) profileFields.profilePicture = profilePicture;

  try {
    let user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: profileFields },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/users/friend-request/:id
// @desc    Send friend request
// @access  Private
router.put('/friend-request/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    const me = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ msg: 'User not found' });

    if (user.friendRequests.includes(req.user.id) || user.friends.includes(req.user.id)) {
      return res.status(400).json({ msg: 'Request already sent or already friends' });
    }

    user.friendRequests.push(req.user.id);
    await user.save();

    res.json({ msg: 'Friend request sent' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/users/friend-request/accept/:id
// @desc    Accept friend request
// @access  Private
router.put('/friend-request/accept/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const requester = await User.findById(req.params.id);

    if (!requester) return res.status(404).json({ msg: 'User not found' });

    if (!user.friendRequests.includes(req.params.id)) {
      return res.status(400).json({ msg: 'No request from this user' });
    }

    user.friends.push(req.params.id);
    requester.friends.push(req.user.id);

    user.friendRequests = user.friendRequests.filter(id => id.toString() !== req.params.id);

    await user.save();
    await requester.save();

    res.json(user.friends);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/users/friend-request/reject/:id
// @desc    Reject friend request
// @access  Private
router.put('/friend-request/reject/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user.friendRequests.includes(req.params.id)) {
      return res.status(400).json({ msg: 'No request from this user' });
    }

    user.friendRequests = user.friendRequests.filter(id => id.toString() !== req.params.id);
    await user.save();

    res.json({ msg: 'Friend request rejected' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') return res.status(404).json({ msg: 'User not found' });
    res.status(500).send('Server error');
  }
});

module.exports = router;
