const express = require('express');
const router = express.Router();

const isLoggedIn = require('../middleware/authMiddleware');
const productController = require('../controllers/productController');

router.get('/admin/products', isLoggedIn, productController.getProducts);
router.post('/admin/products', isLoggedIn, productController.createProduct);

module.exports = router;