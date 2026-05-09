const Product = require('../models/Product');
const User = require('../models/User');
const { Op } = require('sequelize');

/* =========================
   GET PRODUCTS (ADMIN)
========================= */
const getProducts = async (req, res) => {
  try {
    const { search, vendor } = req.query;

    let where = {};

    // search by name
    if (search) {
      where.name = {
        [Op.like]: `%${search}%`
      };
    }

    // filter by vendor (IMPORTANT: DB column is user_id)
    if (vendor) {
      where.user_id = vendor;
    }

    const products = await Product.findAll({
      where,
      include: [
        {
          model: User,
          as: 'vendor', // must match association in Product model
          attributes: ['id', 'name']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    const vendors = await User.findAll({
      where: { role: 'vendor' },
      attributes: ['id', 'name']
    });

    res.render('admin/products/index', {
      products,
      vendors,              // ✅ FIXED (was missing before)
      search: search || '',
      vendor: vendor || '',
      user: req.session.user
    });

  } catch (error) {
    console.log(error);
    res.status(500).send('Server error');
  }
};

/* =========================
   CREATE PRODUCT
========================= */
const createProduct = async (req, res) => {
  try {
    const { name, price, stock, description, user_id } = req.body;

    await Product.create({
      name,
      price,
      stock,
      description,
      user_id // ✅ matches your DB column
    });

    return res.redirect('/admin/products');

  } catch (error) {
    console.log(error);
    res.status(500).send('Server error');
  }
};

module.exports = {
  getProducts,
  createProduct
};