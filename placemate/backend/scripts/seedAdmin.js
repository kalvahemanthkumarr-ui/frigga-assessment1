require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const seeds = [
      { name: 'Placement Officer', email: process.env.OFFICER_EMAIL, password: process.env.OFFICER_PASSWORD, role: 'officer' },
      { name: 'PlaceMate Admin', email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, role: 'admin' },
    ].filter((item) => item.email && item.password);

    for (const seedUser of seeds) {
      const existing = await User.findOne({ email: seedUser.email.toLowerCase() });
      if (!existing) {
        await User.create({
          ...seedUser,
          email: seedUser.email.toLowerCase(),
          password: await bcrypt.hash(seedUser.password, 12),
        });
        console.log(`Seeded ${seedUser.role}`);
      } else {
        console.log(`${seedUser.role} already exists`);
      }
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
