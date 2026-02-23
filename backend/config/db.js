import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI ||
      'mongodb+srv://admin:admin@cluster0.pyaeig4.mongodb.net/?appName=Cluster0'
    );

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('DB connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;
