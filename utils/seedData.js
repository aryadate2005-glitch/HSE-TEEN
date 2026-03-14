const mongoose = require('mongoose');
require('dotenv').config();

const User = require('../models/User');

const seedUsers = [
  {
    name: 'Worker Test',
    email: 'worker@test.com',
    password: 'test123',
    role: 'worker',
    employeeId: 'EMP001',
    phone: '9876543210',
    department: 'Construction',
    isEmailVerified: true,
    isActive: true,
  },
  {
    name: 'Supervisor Test',
    email: 'supervisor@test.com',
    password: 'test123',
    role: 'supervisor',
    employeeId: 'EMP002',
    phone: '9876543211',
    department: 'Construction',
    isEmailVerified: true,
    isActive: true,
  },
  {
    name: 'Safety Officer Test',
    email: 'safetyofficer@test.com',
    password: 'test123',
    role: 'safety_officer',
    employeeId: 'EMP003',
    phone: '9876543212',
    department: 'HSE',
    isEmailVerified: true,
    isActive: true,
  },
  {
    name: 'Management Test',
    email: 'management@test.com',
    password: 'test123',
    role: 'management',
    employeeId: 'EMP004',
    phone: '9876543213',
    department: 'Management',
    isEmailVerified: true,
    isActive: true,
  },
];

const runSeed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');

    // Delete existing users
    await User.deleteMany({});
    console.log('🗑️  Cleared existing users');

    // Use new User() + save() so pre-save hook hashes password correctly
    for (const userData of seedUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created: ${user.email} (${user.role})`);
    }

    console.log('\n─────────────────────────────────────────');
    console.log('  LOGIN CREDENTIALS FOR TESTING');
    console.log('─────────────────────────────────────────');
    seedUsers.forEach((u) => {
      console.log(`  Role     : ${u.role}`);
      console.log(`  Email    : ${u.email}`);
      console.log(`  Password : ${u.password}`);
      console.log('─────────────────────────────────────────');
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

runSeed();