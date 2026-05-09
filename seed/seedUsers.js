const bcrypt = require('bcryptjs');
const { sequelize } = require('../config/db');
const User = require('../models/User');

const seedUsers = async () => {
  try {
    await sequelize.sync({ force: false }); // don't drop tables

    const hashedPassword = await bcrypt.hash('123456', 10);

    const users = [
      {
        name: 'Admin User',
        email: 'admin@test.com',
        password: hashedPassword,
        role: 'admin'
      },
      {
        name: 'Vendor User',
        email: 'vendor@test.com',
        password: hashedPassword,
        role: 'vendor'
      },
      {
        name: 'Customer User',
        email: 'customer@test.com',
        password: hashedPassword,
        role: 'customer'
      }
    ];

    for (const user of users) {
      const exists = await User.findOne({ where: { email: user.email } });

      if (!exists) {
        await User.create(user);
        console.log(`Created: ${user.role}`);
      } else {
        console.log(`Already exists: ${user.role}`);
      }
    }

    console.log('✅ Seeding completed!');
    process.exit();

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedUsers();