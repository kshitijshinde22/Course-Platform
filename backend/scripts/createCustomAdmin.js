const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function createCustomAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const email = 'admin123@gmail.com';
    const password = 'admins@123';
    const name = 'Admin User';

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email, role: 'admin' });
    if (existingAdmin) {
      console.log('Admin with this email already exists');
      console.log('If you forgot the password, you need to delete the user first or use a different email');
      process.exit(0);
    }

    // Check if email exists as student
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('User with this email already exists. Updating to admin...');
      existingUser.role = 'admin';
      existingUser.password = password; // Will be re-hashed
      await existingUser.save();
      console.log('User updated to admin successfully!');
      console.log(`Email: ${email}`);
      console.log(`Password: ${password}`);
      process.exit(0);
    }

    // Create new admin user
    const admin = new User({
      name: name,
      email: email,
      password: password, // Will be hashed automatically by the pre-save hook
      role: 'admin'
    });

    await admin.save();
    console.log('Admin created successfully!');
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
}

createCustomAdmin();

