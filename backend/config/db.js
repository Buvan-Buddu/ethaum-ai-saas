const mongoose = require('mongoose');
const env = require('./env');

const connectDB = async () => {
  if (!env.DATABASE_URL) {
    console.error('[db error] ❌ DATABASE_URL is required but not set.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(env.DATABASE_URL, { serverSelectionTimeoutMS: 5000 });
    console.log(`[db] ✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[db error] ❌ Failed to connect to MongoDB (but keeping server alive): ${error.message}`);
  }
};

module.exports = connectDB;
