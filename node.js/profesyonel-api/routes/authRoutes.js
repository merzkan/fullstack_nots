// routes/authRoutes.js

const express = require('express');
const router = express.Router();

// Controller'dan registerUser fonksiyonunu içe aktar
const { registerUser, loginUser } = require('../controllers/authController');

// '/register' yoluna bir POST isteği geldiğinde, registerUser fonksiyonunu çalıştır
router.post('/register', registerUser);

// Giriş rotası 
router.post('/login', loginUser);

module.exports = router;