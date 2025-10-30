import Donation from '../models/Donation.js';
import Transaction from '../models/Transaction.js';
import User from '../models/User.js';
import Reward from '../models/Reward.js';
import hederaService from '../services/hederaService.js';

// Calculate tokens based on donation
const calculateTokens = (category, quantity) => {
  const tokenRates = {
    'books': 10,
    'food': 5,
    'clothes': 3,
    'environment': 15,
    'education': 12,
    'healthcare': 8
  };
  
  const baseTokens = tokenRates[category] || 5;
  return baseTokens * parseInt(quantity) || 0;
};

// Calculate environmental impact
const calculateImpact = (category, quantity) => {
  const impactRates = {
    'books': { livesImpacted: 3, carbonReduced: 2, wasteReduced: 1 },
    'food': { livesImpacted: 5, carbonReduced: 1, wasteReduced: 2 },
    'clothes': { livesImpacted: 2, carbonReduced: 3, wasteReduced: 4 },
    'environment': { livesImpacted: 1, carbonReduced: 10, wasteReduced: 8 },
    'education': { livesImpacted: 4, carbonReduced: 1, wasteReduced: 1 },
    'healthcare': { livesImpacted: 6, carbonReduced: 1, wasteReduced: 2 }
  };
  
  const baseImpact = impactRates[category] || { livesImpacted: 1, carbonReduced: 1, wasteReduced: 1 };
  const qty = parseInt(quantity) || 1;
  
  return {
    livesImpacted: baseImpact.livesImpacted * qty,
    carbonReduced: baseImpact.carbonReduced * qty,
    wasteReduced: baseImpact.wasteReduced * qty
  };
};

// Create Donation
export const createDonation = async (req, res) => {
  try {
    const { category, title, description, quantity, recipient, location, photos } = req.body;
    
    // Calculate tokens and impact
    const tokens = calculateTokens(category, quantity);
    const impact = calculateImpact(category, quantity);

    const donation = new Donation({
      user: req.user._id,
      category,
      title,
      description,
      quantity,
      recipient,
      location,
      photos: photos || [],
      tokens,
      impact,
      status: 'pending'
    });

    await donation.save();
    await donation.populate('user', 'name email');

    // Award tokens via Hedera
    if (req.user.hederaAccount?.accountId) {
      const transferResult = await hederaService.transferTokens(
        req.user.hederaAccount.accountId,
        tokens
      );

      if (transferResult.success) {
        donation.transactionHash = transferResult.transactionId;
        await donation.save();

        // Update user balance
        const user = await User.findById(req.user._id);
        const currentBalance = parseFloat(user.hederaAccount?.balance) || 0;
        user.hederaAccount.balance = (currentBalance + tokens).toString();
        await user.save();

        // Create transaction record
        await Transaction.create({
          user: req.user._id,
          type: 'DONATION_REWARD',
          amount: tokens,
          description: `Tokens awarded for ${category} donation`,
          referenceId: donation._id,
          referenceModel: 'Donation'
        });
      }
    }

    res.status(201).json({
      success: true,
      message: 'Donation recorded successfully!',
      data: {
        donation,
        tokensAwarded: tokens,
        impact
      }
    });

  } catch (error) {
    console.error('Create donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create donation'
    });
  }
};

// Get User Donations
export const getUserDonations = async (req, res) => {
  try {
    const { status, category, page = 1, limit = 10 } = req.query;
    
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (category) filter.category = category;

    const donations = await Donation.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Donation.countDocuments(filter);
    const totalTokens = await Donation.aggregate([
      { $match: filter },
      { $group: { _id: null, total: { $sum: '$tokens' } } }
    ]);

    res.json({
      success: true,
      data: donations,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      },
      summary: {
        totalDonations: total,
        totalTokensEarned: totalTokens[0]?.total || 0
      }
    });

  } catch (error) {
    console.error('Get donations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch donations'
    });
  }
};

// Verify Donation (Admin function)
export const verifyDonation = async (req, res) => {
  try {
    const { donationId } = req.params;
    const { status, notes } = req.body;

    const donation = await Donation.findById(donationId);
    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found'
      });
    }

    donation.status = status;
    donation.verifiedBy = req.user._id;
    donation.verifiedAt = new Date();
    
    if (notes) {
      donation.verificationNotes = notes;
    }

    await donation.save();
    await donation.populate('verifiedBy', 'name');

    res.json({
      success: true,
      message: `Donation ${status} successfully`,
      data: donation
    });

  } catch (error) {
    console.error('Verify donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify donation'
    });
  }
};

// Get User Stats
export const getUserStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const [donationStats, transactionStats, user] = await Promise.all([
      // Donation statistics
      Donation.aggregate([
        { $match: { user: userId } },
        { 
          $group: {
            _id: '$category',
            count: { $sum: 1 },
            totalTokens: { $sum: '$tokens' }
          }
        }
      ]),
      
      // Transaction statistics
      Transaction.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: '$type',
            count: { $sum: 1 },
            totalAmount: { $sum: '$amount' }
          }
        }
      ]),
      
      // User data
      User.findById(userId).select('hederaAccount name')
    ]);

    const totalDonations = await Donation.countDocuments({ user: userId });
    const totalTokensEarned = donationStats.reduce((sum, stat) => sum + stat.totalTokens, 0);

    res.json({
      success: true,
      data: {
        user: {
          name: user.name,
          accountId: user.hederaAccount?.accountId,
          balance: parseFloat(user.hederaAccount?.balance) || 0
        },
        donations: {
          total: totalDonations,
          byCategory: donationStats,
          totalTokensEarned
        },
        transactions: transactionStats,
        impact: {
          totalLives: donationStats.reduce((sum, stat) => sum + (stat.count * 3), 0),
          totalCarbon: donationStats.reduce((sum, stat) => sum + (stat.count * 2), 0)
        }
      }
    });

  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user statistics'
    });
  }
};

// Redeem Reward
export const redeemReward = async (req, res) => {
  try {
    const { rewardId } = req.params;
    
    const reward = await Reward.findOne({ _id: rewardId, isActive: true });
    if (!reward) {
      return res.status(404).json({
        success: false,
        message: 'Reward not found or unavailable'
      });
    }

    const user = await User.findById(req.user._id);
    const userBalance = parseFloat(user.hederaAccount?.balance) || 0;

    if (userBalance < reward.pointsRequired) {
      return res.status(400).json({
        success: false,
        message: `Insufficient tokens. You need ${reward.pointsRequired} but have ${userBalance}`
      });
    }

    // Process Hedera transfer (send tokens back to treasury)
    if (user.hederaAccount?.accountId) {
      const transferResult = await hederaService.transferHbarToTreasury(
        user.hederaAccount.accountId,
        reward.pointsRequired
      );

      if (!transferResult.success) {
        return res.status(400).json({
          success: false,
          message: 'Blockchain transfer failed: ' + transferResult.error
        });
      }
    }

    // Update user balance
    user.hederaAccount.balance = (userBalance - reward.pointsRequired).toString();
    await user.save();

    // Create transaction record
    await Transaction.create({
      user: req.user._id,
      type: 'REWARD_REDEMPTION',
      amount: -reward.pointsRequired,
      description: `Redeemed reward: ${reward.name}`,
      referenceId: reward._id,
      referenceModel: 'Reward'
    });

    // Generate redemption code
    const redemptionCode = `GIVE-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    res.json({
      success: true,
      message: `Successfully redeemed ${reward.name}!`,
      data: {
        reward: reward.name,
        tokensSpent: reward.pointsRequired,
        newBalance: user.hederaAccount.balance,
        redemptionCode,
        instructions: reward.redemptionInstructions || 'Show this code to claim your reward'
      }
    });

  } catch (error) {
    console.error('Redeem reward error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to redeem reward'
    });
  }
};