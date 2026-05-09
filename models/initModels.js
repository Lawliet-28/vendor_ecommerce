const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');

const User = require('./User')(sequelize, DataTypes);
const Order = require('./Order')(sequelize, DataTypes);
const OrderItem = require('./OrderItem')(sequelize, DataTypes);
const Product = require('./Product')(sequelize, DataTypes);

// associations
Order.associate && Order.associate({ User, OrderItem });
OrderItem.associate && OrderItem.associate({ Order, Product });

module.exports = {
  sequelize,
  User,
  Order,
  OrderItem,
  Product
};