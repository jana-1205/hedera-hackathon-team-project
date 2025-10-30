import express from 'express';

const router = express.Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Give2Get API is running',
    timestamp: new Date().toISOString()
  });
});

// Add these missing endpoints that your frontend expects
router.get('/auth/profile', async (req, res) => {
  try {
    // For testing, return mock data
    res.json({
      success: true,
      user: {
        id: 'demo-user-id',
        name: 'Demo User', 
        email: 'demo@example.com',
        userType: 'individual',
        hederaAccount: {
          accountId: '0.0.1234567',
          publicKey: '302a300506032b6570032100123456789abcdef',
          balance: "1597"
        },
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch profile'
    });
  }
});

// Mock rewards endpoint
router.get('/rewards', async (req, res) => {
  try {
    const rewards = [
      {
        id: '1',
        name: 'Welcome Bonus',
        description: '100 tokens for signing up',
        value: 100,
        type: 'signup',
        status: 'available'
      },
      {
        id: '2',
        name: 'First Donation',
        description: '50 tokens for your first donation',
        value: 50, 
        type: 'donation',
        status: 'available'
      }
    ];
    res.json(rewards);
  } catch (error) {
    console.error('Rewards error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch rewards'
    });
  }
});

// Mock donation history endpoint  
router.get('/donations/history', async (req, res) => {
  try {
    const donations = [
      {
        id: '1',
        organization: 'Red Cross',
        amount: 100,
        tokens: 100,
        cause: 'Disaster Relief',
        date: new Date().toISOString(),
        status: 'completed'
      },
      {
        id: '2',
        organization: 'Local Food Bank',
        amount: 50,
        tokens: 50,
        cause: 'Hunger Relief',
        date: new Date(Date.now() - 86400000).toISOString(),
        status: 'completed'
      }
    ];
    res.json(donations);
  } catch (error) {
    console.error('Donations error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch donations'
    });
  }
});

export default router; 