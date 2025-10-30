import express from 'express';
import User from '../models/User.js';
import Donation from '../models/Donation.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// 🔥 ADD THIS - GET USER PROFILE (NO AUTH FOR NOW)
router.get('/profile', async (req, res) => {
  try {
    // Return mock user data
    const userData = {
      id: 1,
      name: 'Demo User',
      email: 'demo@example.com',
      points: 2847,
      hederaAccount: {
        balance: '2847',
        accountId: '0.0.1234567'
      }
    };
    
    res.json(userData);
  } catch (error) {
    console.error('Get profile error:', error);
    res.json({
      id: 1,
      name: 'Demo User',
      email: 'demo@example.com',
      points: 2847
    });
  }
});

// 🔥 ADD THIS - GET USER TOKENS
router.get('/tokens', async (req, res) => {
  try {
    res.json({
      balance: 2847,
      tokens: [
        { id: 1, name: 'Reward Points', balance: 2847 }
      ]
    });
  } catch (error) {
    console.error('Get tokens error:', error);
    res.json({ balance: 2847 });
  }
});

// 🔥 ADD THIS - GET USER HEDERA INFO
router.get('/hedera', async (req, res) => {
  try {
    res.json({
      accountId: '0.0.1234567',
      balance: '1597',
      publicKey: '302a300506032b6570032100123456789abcdef'
    });
  } catch (error) {
    console.error('Get hedera error:', error);
    res.json({
      accountId: '0.0.1234567',
      balance: '1597'
    });
  }
});

// KEEP YOUR EXISTING ROUTE
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    const donations = await Donation.find({ user: req.user._id });
    
    const stats = {
      totalDonations: donations.length,
      totalTokens: parseFloat(user.hederaAccount?.balance) || 0,
      impact: {
        books: donations.filter(d => d.category === 'books').length,
        food: donations.filter(d => d.category === 'food').length,
        clothes: donations.filter(d => d.category === 'clothes').length,
        environment: donations.filter(d => d.category === 'environment').length
      }
    };

    res.json({
      success: true,
      data: {
        user,
        stats
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile'
    });
  }
});

export default router;