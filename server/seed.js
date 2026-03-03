/**
 * Seed Script for Mini CRM
 * This script creates a demo admin user and some test leads
 * Run this after setting up your database
 */

require('dotenv').config();
const { sequelize } = require('./config/database');
const Admin = require('./models/Admin');
const Lead = require('./models/Lead');

// Sample data
const sampleAdmin = {
  name: 'Demo Admin',
  email: 'demo@admin.com',
  password: 'demo123' // Will be hashed automatically
};

const sampleLeads = [
  {
    name: 'John Smith',
    email: 'john.smith@example.com',
    phone: '+1 234 567 8900',
    source: 'Website',
    status: 'new',
    notes: 'Interested in premium package'
  },
  {
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    phone: '+1 234 567 8901',
    source: 'LinkedIn',
    status: 'contacted',
    notes: 'Follow up next week'
  },
  {
    name: 'Mike Williams',
    email: 'mike.w@example.com',
    phone: '+1 234 567 8902',
    source: 'Referral',
    status: 'converted',
    notes: 'Successfully closed deal'
  },
  {
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    phone: '+1 234 567 8903',
    source: 'Website',
    status: 'new',
    notes: 'Asked about pricing'
  },
  {
    name: 'David Brown',
    email: 'david.brown@example.com',
    phone: '',
    source: 'LinkedIn',
    status: 'contacted',
    notes: 'Very interested, waiting for proposal'
  },
  {
    name: 'Jessica Wilson',
    email: 'jessica.w@example.com',
    phone: '+1 234 567 8905',
    source: 'Referral',
    status: 'new',
    notes: 'Referred by Mike Williams'
  },
  {
    name: 'Robert Taylor',
    email: 'robert.t@example.com',
    phone: '+1 234 567 8906',
    source: 'Website',
    status: 'contacted',
    notes: 'Scheduled demo for next Monday'
  },
  {
    name: 'Jennifer Martinez',
    email: 'jennifer.m@example.com',
    phone: '+1 234 567 8907',
    source: 'Other',
    status: 'converted',
    notes: 'Signed contract yesterday'
  }
];

// Connect to database and seed
const seedDatabase = async () => {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Connected to MySQL Database');

    // Sync models (create tables if they don't exist)
    await sequelize.sync({ force: true }); // force: true will drop existing tables
    console.log('🗑️  Database synced (tables created/reset)');

    // Create admin user
    const admin = await Admin.create(sampleAdmin);
    console.log('👤 Created demo admin user:');
    console.log(`   Email: ${admin.email}`);
    console.log(`   Password: demo123`);

    // Create sample leads
    const leads = await Lead.bulkCreate(sampleLeads);
    console.log(`📊 Created ${leads.length} sample leads`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n🚀 You can now login with:');
    console.log('   Email: demo@admin.com');
    console.log('   Password: demo123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
