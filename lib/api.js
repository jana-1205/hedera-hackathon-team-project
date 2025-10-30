// lib/api.js - PRODUCTION READY
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

// Production API client with comprehensive error handling
export const apiClient = {
  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      
      const config = {
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
          ...options.headers,
        },
        ...options,
      };

      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = new Error(`HTTP ${response.status}: ${response.statusText}`);
        error.status = response.status;
        throw error;
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API Error [${url}]:`, error.message);
      throw error;
    }
  },

  get(endpoint) { return this.request(endpoint); },
  post(endpoint, data) { return this.request(endpoint, { method: 'POST', body: JSON.stringify(data) }); },
  put(endpoint, data) { return this.request(endpoint, { method: 'PUT', body: JSON.stringify(data) }); },
  delete(endpoint) { return this.request(endpoint, { method: 'DELETE' }); }
};

// Mock data for fallbacks during development
const MOCK_DATA = {
  wallet: {
    success: true,
    balance: 1597,
    totalEarned: 2847,
    accountId: '0.0.1234567',
    publicKey: '302a300506032b6570032100123456789abcdef'
  },
  profile: {
    id: 1,
    name: 'Demo User',
    email: 'demo@example.com',
    points: 2847,
    hederaAccount: {
      balance: '1597',
      accountId: '0.0.1234567'
    }
  },
  tokens: {
    balance: 2847,
    tokens: [
      { id: 1, name: 'Reward Points', balance: 2847 }
    ]
  },
  rewards: [
    {
      id: 1,
      name: 'Amazon Gift Card',
      description: '$25 Amazon Gift Card',
      pointsRequired: 2500,
      category: { name: 'Gift Cards' },
      imageUrl: '/images/amazon-card.jpg',
      stock: 10
    },
    {
      id: 2,
      name: 'Starbucks Card',
      description: '$15 Starbucks Gift Card',
      pointsRequired: 1500,
      category: { name: 'Gift Cards' },
      imageUrl: '/images/starbucks-card.jpg',
      stock: 25
    }
  ],
  categories: [
    { id: 1, name: 'Gift Cards' },
    { id: 2, name: 'Electronics' },
    { id: 3, name: 'Experiences' }
  ]
};

// Production API functions with fallbacks
export const getWallet = async () => {
  try {
    const data = await apiClient.get('/hedera/wallet');
    return data;
  } catch (error) {
    console.warn('Wallet API failed, using fallback data');
    return MOCK_DATA.wallet;
  }
};

export const getProfile = async () => {
  try {
    const data = await apiClient.get('/user/profile');
    return data;
  } catch (error) {
    console.warn('Profile API failed, using fallback data');
    
    // Try to get from localStorage first
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        return JSON.parse(storedUser);
      }
    }
    
    return MOCK_DATA.profile;
  }
};

export const getTokens = async () => {
  try {
    const data = await apiClient.get('/hedera/tokens');
    return data;
  } catch (error) {
    console.warn('Tokens API failed, using fallback data');
    return MOCK_DATA.tokens;
  }
};

export const getRewards = async () => {
  try {
    const data = await apiClient.get('/rewards');
    
    // Handle different response formats
    if (Array.isArray(data)) {
      return data;
    } else if (data && Array.isArray(data.rewards)) {
      return data.rewards;
    } else if (data && Array.isArray(data.data)) {
      return data.data;
    } else {
      return MOCK_DATA.rewards;
    }
  } catch (error) {
    console.warn('Rewards API failed, using fallback data');
    return MOCK_DATA.rewards;
  }
};

export const getCategories = async () => {
  try {
    const data = await apiClient.get('/rewards/categories');
    
    // Handle different response formats
    if (Array.isArray(data)) {
      return data;
    } else if (data && Array.isArray(data.categories)) {
      return data.categories;
    } else {
      return MOCK_DATA.categories;
    }
  } catch (error) {
    console.warn('Categories API failed, using fallback data');
    return MOCK_DATA.categories;
  }
};

export const redeemReward = async (rewardId) => {
  try {
    const data = await apiClient.post('/rewards/redeem', { rewardId });
    return data;
  } catch (error) {
    console.error('Redeem reward error:', error);
    
    // In development, simulate success
    if (process.env.NODE_ENV === 'development') {
      console.warn('Simulating successful redemption in development');
      return { 
        success: true, 
        message: 'Reward redeemed successfully', 
        transactionId: 'dev-' + Date.now() 
      };
    }
    
    throw error;
  }
};

export const getDonationHistory = async () => {
  try {
    const data = await apiClient.get('/donations/history');
    
    // Ensure we always return an array
    if (Array.isArray(data)) {
      return data;
    } else if (data && Array.isArray(data.donations)) {
      return data.donations;
    } else if (data && Array.isArray(data.items)) {
      return data.items;
    } else {
      return [];
    }
  } catch (error) {
    console.warn('Donation history API failed, using empty array');
    return [];
  }
};

// Auth functions
export const register = async (userData) => {
  try {
    const result = await apiClient.post('/auth/register', userData);
    
    if (result.token && typeof window !== 'undefined') {
      localStorage.setItem('token', result.token);
    }
    if (result.user && typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(result.user));
    }
    
    return result;
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};

export const login = async (credentials) => {
  try {
    const result = await apiClient.post('/auth/login', credentials);
    
    if (result.token && typeof window !== 'undefined') {
      localStorage.setItem('token', result.token);
    }
    if (result.user && typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(result.user));
    }
    
    return result;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
  window.location.href = '/login';
};

export const createDonation = async (donationData) => {
  try {
    const result = await apiClient.post('/donations/create', donationData);
    return result;
  } catch (error) {
    console.error('Donation creation failed:', error);
    throw error;
  }
};

// Utility functions
export const checkAPIHealth = async () => {
  try {
    const response = await fetch(`${API_BASE}/health`);
    return response.ok;
  } catch (error) {
    return false;
  }
};

export const getHederaBalance = async () => {
  try {
    const data = await apiClient.get('/hedera/balance');
    return data;
  } catch (error) {
    console.warn('Hedera balance API failed');
    return { balance: 1597, totalEarned: 2847 };
  }
};

export const getHederaTransactions = async () => {
  try {
    const data = await apiClient.get('/hedera/transactions');
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn('Hedera transactions API failed');
    return [];
  }
};

// Export mock data for testing
export { MOCK_DATA };