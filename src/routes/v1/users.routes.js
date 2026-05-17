const express = require('express');
const router = express.Router();
const { protect } = require('../../middleware/auth.middleware');
const {
  getUserProfile,
  updateProfile,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing
} = require('../../controllers/user.controller');

// Protected routes (must come before /:username to avoid conflicts)
router.put('/me', protect, updateProfile);
router.post('/:id/follow', protect, followUser);
router.delete('/:id/follow', protect, unfollowUser);

// Public routes
router.get('/:username', getUserProfile);
router.get('/:id/followers', getFollowers);
router.get('/:id/following', getFollowing);

module.exports = router;