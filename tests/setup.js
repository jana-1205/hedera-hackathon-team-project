// tests/setup.js
const mongoose = require('mongoose');

afterAll(async () => {
  // Close MongoDB connection
  await mongoose.connection.close();
  const { cleanup } = require('../services/hederaService');

// Global cleanup after all tests
afterAll(async () => {
  await cleanup();
  // Give time for connections to close
  await new Promise(resolve => setTimeout(resolve, 1000));
});

// Force exit after timeout
setTimeout(() => {
  console.log('Tests completed, forcing exit...');
  process.exit(0);
}, 30000); 
  // Close any other connections
  if (global.__SERVER__) {
    await new Promise((resolve) => global.__SERVER__.close(resolve));
  }
});