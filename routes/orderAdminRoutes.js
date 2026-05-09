const express = require('express');
const router = express.Router();

const isLoggedIn = require('../middleware/authMiddleware');

const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');
const OrderItem = require('../models/OrderItem');


/* =========================
   ADMIN ORDERS PAGE
========================= */
router.get('/admin/orders', isLoggedIn, async (req, res) => {
  try {

    const orders = await Order.findAll({
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.render('admin/orders/index', {
      user: req.session.user,
      orders
    });

  } catch (err) {
    console.log(err);
    res.status(500).send('Server Error');
  }
});


/* =========================
   ORDER DETAILS
========================= */
router.get('/admin/orders/:id', isLoggedIn, async (req, res) => {
  try {

    const order = await Order.findByPk(req.params.id, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email']
        },
        {
          model: OrderItem,
          include: [
            {
              model: Product
            }
          ]
        }
      ]
    });

    if (!order) {
      return res.status(404).send('Order not found');
    }

    res.render('admin/orders/show', {
      user: req.session.user,
      order
    });

  } catch (err) {
    console.log(err);
    res.status(500).send('Server Error');
  }
});


/* =========================
   UPDATE ORDER STATUS
========================= */
router.post('/admin/orders/:id/status', isLoggedIn, async (req, res) => {
  try {

    const { status } = req.body;

    await Order.update(
      { status },
      {
        where: {
          id: req.params.id
        }
      }
    );

    res.json({
      success: true
    });

  } catch (err) {
    console.log(err);

    res.json({
      success: false
    });
  }
});


module.exports = router;