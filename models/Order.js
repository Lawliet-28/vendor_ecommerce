const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Order = sequelize.define('Order', {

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

  total: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
     field: 'total_price'
  },

  status: {
    type: DataTypes.ENUM(
      'pending',
      'processing',
      'shipped',
      'delivered'
    ),
    defaultValue: 'pending'
  }

}, {
  tableName: 'orders',
  timestamps: true
});

module.exports = Order;