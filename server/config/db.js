import mongoose from 'mongoose';

let mongoConnected = false;

/**
 * Connect to MongoDB using Mongoose.
 * Falls back gracefully to local JSON storage if MongoDB is not running locally,
 * so the API remains testable out of the box.
 */
export async function connectDB() {
  const configuredUri = (process.env.MONGODB_URI || '').trim();
  if (!configuredUri && process.env.NODE_ENV === 'production') {
    mongoConnected = false;
    console.warn('⚠ MONGODB_URI not set in production. Running with local JSON persistence at server/data/db.json.');
    return;
  }

  const uri = configuredUri || 'mongodb://127.0.0.1:27017/promptforge_ats';

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    mongoConnected = true;
    console.log(`✓ MongoDB connected: ${conn.connection.host} (${conn.connection.name})`);
  } catch (error) {
    mongoConnected = false;
    console.warn(`⚠ MongoDB not reachable (${error.message}). Running with local JSON persistence at server/data/db.json.`);
  }
}

export function isMongoConnected() {
  return mongoConnected && mongoose.connection.readyState === 1;
}
