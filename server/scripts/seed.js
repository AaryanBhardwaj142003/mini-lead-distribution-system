require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Lead = require('../models/Lead');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
};

const seedDB = async () => {
  try {
    await User.deleteMany({});
    await Lead.deleteMany({});
    console.log('🧹 Cleared database');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'Admin',
    });
    console.log('✅ Admin created:', admin.email);

    const agents = [];
    for (let i = 1; i <= 3; i++) {
      const agent = await User.create({
        name: `Agent ${i}`,
        email: `agent${i}@example.com`,
        password: 'password123',
        role: 'Agent',
        isActive: true,
      });
      agents.push(agent);
      console.log(`✅ Agent ${i} created`);
    }

    const sampleData = [
      { name: 'John Smith', email: 'john@company.com', phone: '555-0101' },
      { name: 'Sarah Johnson', email: 'sarah@tech.com', phone: '555-0102' },
      { name: 'Mike Wilson', email: 'mike@startup.io', phone: '555-0103' },
      { name: 'Emma Brown', email: 'emma@business.org', phone: '555-0104' },
      { name: 'David Lee', email: 'david@corp.com', phone: '555-0105' },
    ];

    for (const data of sampleData) {
      await Lead.create({
        clientName: data.name,
        email: data.email,
        phone: data.phone,
        status: 'New',
        notes: 'Sample lead for testing',
      });
      console.log(`✅ Lead created: ${data.name}`);
    }

    console.log('\n✨ Database seeding complete!');
    console.log('\n🔐 Test Credentials:');
    console.log('  Admin: admin@example.com / password123');
    console.log('  Agent 1: agent1@example.com / password123');
    console.log('  Agent 2: agent2@example.com / password123');
    console.log('  Agent 3: agent3@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

connectDB().then(seedDB);
