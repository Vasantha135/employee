
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI;
if (!uri) throw new Error('MONGO_URI not set in .env');

const client = new MongoClient(uri);
let db = null;

export async function connectDB() {
  if (!db) {
    await client.connect();
    db = client.db(process.env.DB_NAME || 'employeeDirectory');
    console.log('✅ MongoDB connected:', db.databaseName);
  }
  return db;
}

export function getClient() {
  return client;
}
