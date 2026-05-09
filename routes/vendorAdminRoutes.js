const express = require('express');
const router = express.Router();
const User = require('../models/User');
const isLoggedIn = require('../middleware/authMiddleware');

const multer = require('multer');
const path = require('path');

/* =========================
   MULTER CONFIG (IMAGE UPLOAD)
========================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

/* =========================
   GET ALL VENDORS
========================= */
router.get('/admin/vendors', isLoggedIn, async (req, res) => {
  try {

    const { status } = req.query;

    let where = { role: 'vendor' };

    if (status) {
      where.status = status;
    }

    const vendors = await User.findAll({ where });

    res.render('admin/vendors/index', {
      user: req.session.user,
      vendors,
      status
    });

  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
});

/* =========================
   VIEW SINGLE VENDOR
========================= */
router.get('/admin/vendors/:id', isLoggedIn, async (req, res) => {
  try {

    const vendor = await User.findByPk(req.params.id);

    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).send('Vendor not found');
    }

    res.render('admin/vendors/show', {
      user: req.session.user,
      vendor
    });

  } catch (err) {
    console.log(err);
    res.status(500).send('Server error');
  }
});

/* =========================
   APPROVE VENDOR
========================= */
router.post('/admin/vendors/:id/approve', isLoggedIn, async (req, res) => {
  try {

    await User.update(
      { status: 'active' },
      { where: { id: req.params.id, role: 'vendor' } }
    );

    res.json({ success: true });

  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

/* =========================
   REJECT VENDOR
========================= */
router.post('/admin/vendors/:id/reject', isLoggedIn, async (req, res) => {
  try {

    await User.update(
      { status: 'rejected' },
      { where: { id: req.params.id, role: 'vendor' } }
    );

    res.json({ success: true });

  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

/* =========================
   CHANGE STATUS (DROPDOWN)
========================= */
router.post('/admin/vendors/:id/status', isLoggedIn, async (req, res) => {
  try {

    const { status } = req.body;

    await User.update(
      { status },
      {
        where: {
          id: req.params.id,
          role: 'vendor'
        }
      }
    );

    res.json({ success: true });

  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

/* =========================
   CREATE VENDOR
========================= */
router.post('/admin/vendors/create', isLoggedIn, async (req, res) => {
  try {

    const {
      name,
      email,
      contact_number,
      location,
      rating
    } = req.body;

    await User.create({
      name,
      email,
      contact_number,
      location,
      rating: rating || 0,
      role: 'vendor',
      status: 'pending',
      image: null
    });

    res.json({ success: true });

  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

/* =========================
   UPDATE VENDOR (WITH IMAGE)
========================= */
router.post(
  '/admin/vendors/:id/update',
  isLoggedIn,
  upload.single('image'),
  async (req, res) => {
    try {

      const { name, email, contact_number, location, rating } = req.body;

      let updateData = {
        name,
        email,
        contact_number,
        location,
        rating
      };

      if (req.file) {
        updateData.image = req.file.filename;
      }

      await User.update(updateData, {
        where: {
          id: req.params.id,
          role: 'vendor'
        }
      });

      res.json({ success: true });

    } catch (err) {
      console.log(err);
      res.json({ success: false });
    }
  }
);

/* =========================
   DELETE VENDOR
========================= */
router.post('/admin/vendors/delete/:id', isLoggedIn, async (req, res) => {
  try {

    await User.destroy({
      where: {
        id: req.params.id,
        role: 'vendor'
      }
    });

    res.json({ success: true });

  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

module.exports = router;