const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User'); // ✅ IMPORTANT

const Product = sequelize.define('Product', {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id'
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  description: {
    type: DataTypes.TEXT
  },

  price: {
    type: DataTypes.DECIMAL(10,2),
    allowNull: false,
    defaultValue: 0
  },

  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },

  image: {
    type: DataTypes.STRING
  }

}, {
  tableName: 'products',
  timestamps: true
});

/* =========================
   🔥 ASSOCIATION (THIS FIXES YOUR ERROR)
========================= */
Product.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'vendor'
});

module.exports = Product;