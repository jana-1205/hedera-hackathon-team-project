import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔄 Testing MongoDB connection...');
console.log('📦 MONGO_URI:', process.env.MONGO_URI ? '✓ Set' : '✗ Missing');

if (!process.env.MONGO_URI) {
  console.error('❌ MONGO_URI is missing from .env file!');
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully!');
    console.log('🏠 Host:', mongoose.connection.host);
    console.log('📊 Database:', mongoose.connection.name);
    process.exit(0);
  })
  .catch(error => {
    console.error('❌ MongoDB connection failed:', error.message);
    console.error('💡 Check your MONGO_URI in backend/.env file');
    process.exit(1);
  });