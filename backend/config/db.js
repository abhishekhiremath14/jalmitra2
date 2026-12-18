
import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missng from .env');
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoB connected successfully');
    console.log('Database:', mongoose.connection.name);

  } catch (error) {
    console.error('MongoDB conection failed:', error.message);
    process.exit(1);
  }
};
