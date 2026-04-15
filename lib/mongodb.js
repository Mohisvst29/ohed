import { MongoClient } from 'mongodb';

const uri = process.env.DATABASE_URL || "mongodb+srv://eslamabdullatif21_db_user:whqHL67PTr4ikyja@cluster0.jpwsjwm.mongodb.net/water_database?retryWrites=true&w=majority&appName=Cluster0";
const options = {};

let client;
let clientPromise;

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise;

// Helper function to get the database
export async function getDatabase() {
  const client = await clientPromise;
  return client.db('water_database');
}

// Helper function to get the products collection
export async function getProductsCollection() {
  const db = await getDatabase();
  return db.collection('products');
}
