// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getMyProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware'); // Güvenlik görevlimizi çağırıyoruz!

// Bu rotaya erişmeden önce 'protect' middleware'i çalışacak
router.get('/profile', protect, getMyProfile);

module.exports = router;