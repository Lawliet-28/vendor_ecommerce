const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

/* =========================
   AUTH ROUTES
========================= */

// REGISTER
router.post('/register', authController.register);

// LOGIN
router.post('/login', authController.login);

// LOGOUT  ✅ THIS FIXES YOUR ERROR
router.get('/logout', authController.logout);

module.exports = router;