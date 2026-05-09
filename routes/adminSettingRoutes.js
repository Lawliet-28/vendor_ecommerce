const express = require('express');
const router = express.Router();

const isLoggedIn = require('../middleware/authMiddleware');
const settingsController = require('../controllers/settingsController');

/* =========================
   ADMIN SETTINGS PAGE
========================= */
router.get('/admin/settings', isLoggedIn, (req, res) => {
  if (req.session.user.role !== 'admin') {
    return res.status(403).send('Access denied');
  }

  res.render('admin/settings/index', {
    user: req.session.user
  });
});

/* =========================
   UPDATE PROFILE
========================= */
router.post('/admin/settings/profile', isLoggedIn, settingsController.updateProfile);

/* =========================
   CHANGE PASSWORD
========================= */
router.post('/admin/settings/password', isLoggedIn, settingsController.changePassword);

module.exports = router;