# MongoDB Migration Guide

## Overview
Your application has been successfully migrated from PostgreSQL to MongoDB for better reliability and data persistence. This guide will help you set up and deploy your MongoDB-powered application.

## What Changed

### 1. Database Schema
- **Provider**: Changed from PostgreSQL to MongoDB
- **ID Type**: Changed from auto-incrementing integers to MongoDB ObjectId strings
- **Connection**: Simplified to use only `DATABASE_URL` (no more `DIRECT_URL`)

### 2. Code Updates
- All product functions updated to handle MongoDB ObjectId strings
- Seed script updated with proper display orders and section flags
- API routes remain compatible (no changes needed)

## Setup Instructions

### 1. Choose Your MongoDB Provider

#### Option A: MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string

#### Option B: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/water_database`

### 2. Environment Configuration

1. Copy `env.example` to `.env.local`:
   ```bash
   cp env.example .env.local
   ```

2. Update `.env.local` with your MongoDB connection string:
   ```env
   DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/water_database?retryWrites=true&w=majority"
   ```

### 3. Install Dependencies and Setup Database

```bash
# Install dependencies
npm install

# Generate Prisma client for MongoDB
npm run db:generate

# Push schema to MongoDB
npm run db:push

# Seed the database with initial data
npm run db:seed
```

### 4. Development

```bash
# Start development server
npm run dev
```

### 5. Production Deployment

#### For Vercel:
1. Add `DATABASE_URL` to your Vercel environment variables
2. Deploy your application
3. Run database setup commands in Vercel's terminal or locally

#### For Other Platforms:
1. Set `DATABASE_URL` environment variable
2. Run the database setup commands
3. Deploy your application

## Database Commands

```bash
# Generate Prisma client
npm run db:generate

# Push schema changes to database
npm run db:push

# Seed database with initial data
npm run db:seed

# Open Prisma Studio (database GUI)
npm run db:studio
```

## Benefits of MongoDB

1. **Better Reliability**: MongoDB Atlas provides 99.95% uptime SLA
2. **Automatic Scaling**: Handles traffic spikes automatically
3. **No Data Loss**: Persistent storage with automatic backups
4. **Global Distribution**: Deploy closer to your users
5. **Built-in Security**: Encryption at rest and in transit

## Troubleshooting

### Connection Issues
- Verify your `DATABASE_URL` is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure your cluster is running

### Data Not Appearing
- Run `npm run db:seed` to populate initial data
- Check if products have proper `displayOrder` values
- Verify `showInFeaturedGrid` and `showInShowcase` flags

### Performance Issues
- MongoDB Atlas automatically handles indexing
- Consider adding custom indexes for frequently queried fields

## Data Structure

Your products now have this structure:
```javascript
{
  id: "ObjectId string",
  name: "Product name",
  price: 25.00,
  image: "/product1.png",
  category: "قوارير مياه",
  description: "Product description",
  inStock: true,
  featured: true,
  bestSeller: false,
  displayOrder: 1,
  showInFeaturedGrid: true,
  showInShowcase: true,
  createdAt: "2024-01-01T00:00:00.000Z",
  updatedAt: "2024-01-01T00:00:00.000Z"
}
```

## Support

If you encounter any issues:
1. Check the MongoDB Atlas dashboard for connection status
2. Review the application logs for error messages
3. Verify your environment variables are set correctly
4. Ensure your database has the proper collections and indexes

