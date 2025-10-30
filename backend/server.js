import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import compression from 'compression';

// Import routes directly (NO AWAIT)
import authRoutes from './routes/auth.js';
import hederaRoutes from './routes/hedera.js';
import donationRoutes from './routes/donations.js';
import rewardRoutes from './routes/rewards.js';
import userRoutes from './routes/user.js';
import coreRoutes from './routes/core.js';

// Load environment variables FIRST
dotenv.config();

// Validate critical environment variables
const requiredEnvVars = ['JWT_SECRET', 'MONGO_URI', 'ENCRYPTION_KEY'];
const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error('❌ Missing required environment variables:', missingEnvVars);
  process.exit(1);
}

const app = express();

// ========================
// SECURITY MIDDLEWARE
// ========================

// Security headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Compression
app.use(compression());

// CORS configuration
const allowedOrigins = process.env.FRONTEND_URL 
  ? [process.env.FRONTEND_URL]
  : ['http://localhost:3000', 'http://127.0.0.1:3000'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Rate limiting
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Too many requests, please try again later.' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Too many authentication attempts, please try again later.' }
});

app.use(generalLimiter);

// ========================
// APPLICATION MIDDLEWARE
// ========================

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ========================
// PUBLIC ROUTES (NO AUTH)
// ========================

// Health check - MUST BE PUBLIC AND BEFORE ANY AUTH
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Give2Get Backend is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    uptime: process.uptime(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// ========================
// PROTECTED ROUTES (WITH AUTH)
// ========================

// Apply auth rate limiting to auth routes only
app.use('/api/auth', authLimiter);
// Protected API routes
app.use('/api/auth', authRoutes);
app.use('/api/hedera', hederaRoutes);
app.use('/api', coreRoutes); // This should come before other routes
app.use('/api/donations', donationRoutes);
app.use('/api/rewards', rewardRoutes);
app.use('/api/user', userRoutes);

// ========================
// ERROR HANDLING
// ========================

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.originalUrl
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('🚨 Error stack:', err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      details: Object.values(err.errors).map(e => e.message)
    });
  }
  
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      error: 'Duplicate field value entered'
    });
  }
  
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      error: 'Invalid token'
    });
  }
  
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(statusCode).json({
    success: false,
    error: process.env.NODE_ENV === 'production' && statusCode === 500 
      ? 'Something went wrong!' 
      : message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

// ========================
// DATABASE & SERVER START
// ========================

// Database connection with PROPER logging
const connectDB = async (retries = 5, delay = 5000) => {
  try {
    console.log('🔄 Attempting to connect to MongoDB...');
    
    // Check if MONGO_URI exists
    if (!process.env.MONGO_URI) {
      console.error('❌ MONGO_URI is not defined in .env file!');
      process.exit(1);
    }
    
    console.log('📦 MongoDB URI found, connecting...');
    
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ MongoDB connected successfully!');
    console.log('🏠 Host:', conn.connection.host);
    console.log('📊 Database:', conn.connection.name);
    
    return conn;
  } catch (error) {
    console.error('❌ MONGODB CONNECTION FAILED:', error.message);
    
    if (retries > 0) {
      console.log(`🔄 Retrying in ${delay/1000} seconds... (${retries} retries left)`);
      setTimeout(() => connectDB(retries - 1, delay), delay);
    } else {
      console.error('💥 FATAL: Could not connect to MongoDB');
      process.exit(1);
    }
  }
};

// ========================
// START SERVER
// ========================

// Start server
const startServer = async () => {
  try {
    await connectDB();
    
    const PORT = process.env.PORT || 4000;
    const server = app.listen(PORT, () => {
      console.log(`\n🚀 Give2Get Backend Server Started:`);
      console.log(`✅ Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`✅ Port: ${PORT}`);
      console.log(`✅ Database: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
      console.log(`✅ Hedera: Initialized`);
      console.log(`✅ Health: http://localhost:${PORT}/api/health`);
      console.log(`✅ Time: ${new Date().toISOString()}`);
      console.log('\n📋 Press Ctrl+C to stop the server\n');
    });

    server.on('error', (error) => {
      console.error('❌ Server error:', error);
      process.exit(1);
    });
    
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();

export default app;