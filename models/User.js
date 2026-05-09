const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false
  },

  role: {
    type: DataTypes.ENUM('admin', 'vendor', 'customer'),
    defaultValue: 'customer'
  },

  status: {
    type: DataTypes.ENUM('active', 'inactive', 'pending', 'suspended'),
    defaultValue: 'pending'
  },

  contact_number: {
    type: DataTypes.STRING,
    allowNull: true
  },

  location: {
    type: DataTypes.STRING,
    allowNull: true
  },

  rating: {
    type: DataTypes.FLOAT,
    defaultValue: 0
  },

  image: {
    type: DataTypes.STRING,
    allowNull: true
  }

}, {
  tableName: 'Users',
  timestamps: true,
  paranoid: true
});


module.exports = User;

const Order = require('./Order');

User.hasMany(Order, {
  foreignKey: 'userId'
});

Order.belongsTo(User, {
  foreignKey: 'userId'
});