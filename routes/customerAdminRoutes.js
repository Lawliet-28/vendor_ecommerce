const express = require('express');
const router = express.Router();
const User = require('../models/User');
const isLoggedIn = require('../middleware/authMiddleware');

/* =========================
   ACTIVE CUSTOMERS
========================= */
router.get('/admin/customers', isLoggedIn, async (req, res) => {
  try {
    const customers = await User.findAll({
      where: { role: 'customer' }
    });

    res.render('admin/customers/index', {
      user: req.session.user,
      customers
    });

  } catch (err) {
    console.log(err);
    res.status(500).send('Server Error');
  }
});

/* =========================
   SUSPENDED CUSTOMERS PAGE
========================= */
router.get('/admin/customers/suspended', isLoggedIn, async (req, res) => {
  try {
    const customers = await User.findAll({
      where: {
        role: 'customer',
        status: 'suspended'
      }
    });

    res.render('admin/customers/suspended', {
      user: req.session.user,
      customers
    });

  } catch (err) {
    console.log(err);
    res.status(500).send('Server Error');
  }
});

/* =========================
   VIEW CUSTOMER (MUST BE LAST)
========================= */
router.get('/admin/customers/view/:id', isLoggedIn, async (req, res) => {
  try {

    const customer = await User.findOne({
      where: {
        id: req.params.id,
        role: 'customer'
      }
    });

    if (!customer) {
      return res.status(404).send('Customer not found');
    }

    res.render('admin/customers/show', {
      user: req.session.user,
      customer
    });

  } catch (err) {
    console.log(err);
    res.status(500).send('Server Error');
  }
});
/* =========================
   STATUS CHANGE
========================= */
router.post('/admin/customers/:id/status', isLoggedIn, async (req, res) => {
  try {

    const { status } = req.body;

    await User.update(
      { status },
      {
        where: {
          id: req.params.id,
          role: 'customer'
        }
      }
    );

    // AUTO DELETE AFTER 10 SECONDS IF SUSPENDED
    if (status === 'suspended') {
      setTimeout(async () => {
        await User.destroy({
          where: {
            id: req.params.id,
            role: 'customer',
            status: 'suspended'
          }
        });

        console.log(`🗑 Deleted customer ${req.params.id}`);
      }, 10000);
    }

    res.json({ success: true });

  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

/* =========================
   DELETE CUSTOMER
========================= */
router.post('/admin/customers/delete/:id', isLoggedIn, async (req, res) => {
  try {

    await User.destroy({
      where: {
        id: req.params.id,
        role: 'customer'
      }
    });

    res.json({ success: true });

  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

module.exports = router;