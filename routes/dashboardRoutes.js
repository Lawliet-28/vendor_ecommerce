const express = require('express');
const router = express.Router();

const isLoggedIn = require('../middleware/authMiddleware');
const User = require('../models/User');

/* =========================
   DASHBOARD REDIRECT (LOGIN ENTRY)
========================= */
router.get('/dashboard', isLoggedIn, (req, res) => {
  const role = req.session.user?.role;

  if (!role) return res.redirect('/login');

  // ONLY ADMIN EXISTS FOR NOW
  if (role === 'admin') return res.redirect('/admin/dashboard');

  // fallback for future roles
  return res.send('Dashboard for this role is not ready yet');
});


/* =========================
   ADMIN DASHBOARD
========================= */
router.get('/admin/dashboard', isLoggedIn, async (req, res) => {
  try {
    if (req.session.user.role !== 'admin') {
      return res.status(403).send('Access denied');
    }

    const totalUsers = await User.count();
    const totalVendors = await User.count({ where: { role: 'vendor' } });
    const totalCustomers = await User.count({ where: { role: 'customer' } });

    res.render('dashboards/admin', {
      user: req.session.user,
      stats: {
        users: totalUsers,
        vendors: totalVendors,
        customers: totalCustomers
      }
    });

  } catch (error) {
    console.log(error);
    res.status(500).send('Server error');
  }
});

module.exports = router;