#!/usr/bin/env node

/**
 * MongoDB Setup Script
 * This script helps set up MongoDB for your water delivery application
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up MongoDB for Water Delivery App...\n');

// Check if .env.local exists
const envPath = path.join(process.cwd(), '.env.local');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env.local file...');
  const envExample = fs.readFileSync(path.join(process.cwd(), 'env.example'), 'utf8');
  fs.writeFileSync(envPath, envExample);
  console.log('✅ .env.local created from env.example');
  console.log('⚠️  Please update DATABASE_URL in .env.local with your MongoDB connection string\n');
} else {
  console.log('✅ .env.local already exists\n');
}

// Check if DATABASE_URL is set
const envContent = fs.readFileSync(envPath, 'utf8');
if (envContent.includes('mongodb+srv://username:password@cluster.mongodb.net')) {
  console.log('⚠️  Please update DATABASE_URL in .env.local with your actual MongoDB connection string\n');
}

try {
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed\n');

  console.log('🔧 Generating Prisma client...');
  execSync('npm run db:generate', { stdio: 'inherit' });
  console.log('✅ Prisma client generated\n');

  console.log('🗄️  Pushing schema to MongoDB...');
  execSync('npm run db:push', { stdio: 'inherit' });
  console.log('✅ Schema pushed to MongoDB\n');

  console.log('🌱 Seeding database...');
  execSync('npm run db:seed', { stdio: 'inherit' });
  console.log('✅ Database seeded with initial data\n');

  console.log('🎉 MongoDB setup complete!');
  console.log('\nNext steps:');
  console.log('1. Update DATABASE_URL in .env.local with your MongoDB connection string');
  console.log('2. Run "npm run dev" to start the development server');
  console.log('3. Visit http://localhost:3000 to see your application');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  console.log('\nTroubleshooting:');
  console.log('1. Make sure you have Node.js installed');
  console.log('2. Check your MongoDB connection string');
  console.log('3. Ensure your MongoDB cluster is running');
  console.log('4. Verify your IP is whitelisted in MongoDB Atlas');
}

