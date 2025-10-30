// Utility for handling API routes in Next.js
import apiClient from './apiClient';

export const apiHandler = {
  // Handle API calls with error handling
  async call(apiMethod, ...args) {
    try {
      const result = await apiMethod(...args);
      return { success: true, data: result };
    } catch (error) {
      console.error('API Handler Error:', error);
      return { 
        success: false, 
        error: error.message || 'An unexpected error occurred',
        code: error.code || 'UNKNOWN_ERROR'
      };
    }
  },

  // Common API patterns
  async withAuth(apiMethod, ...args) {
    const token = apiClient.getToken();
    if (!token) {
      return { 
        success: false, 
        error: 'Authentication required',
        code: 'UNAUTHENTICATED'
      };
    }
    return this.call(apiMethod, ...args);
  },

  // Retry mechanism for blockchain operations
  async withRetry(apiMethod, maxRetries = 3, ...args) {
    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const result = await apiMethod(...args);
        return { success: true, data: result, attempts: attempt };
      } catch (error) {
        lastError = error;
        console.warn(`API attempt ${attempt} failed:`, error.message);
        
        if (attempt < maxRetries) {
          // Wait before retry (exponential backoff)
          await new Promise(resolve => 
            setTimeout(resolve, Math.pow(2, attempt) * 1000)
          );
        }
      }
    }
    
    return { 
      success: false, 
      error: lastError.message,
      code: 'MAX_RETRIES_EXCEEDED'
    };
  }
};

// Hook for API calls in React components
export const useApi = () => {
  return {
    // Auth
    login: (email, password) => apiHandler.call(apiClient.login, email, password),
    register: (userData) => apiHandler.call(apiClient.register, userData),
    getCurrentUser: () => apiHandler.withAuth(apiClient.getCurrentUser),
    
    // Donations
    createDonation: (donationData) => 
      apiHandler.withAuth(apiClient.createDonation, donationData),
    getDonations: (params) => 
      apiHandler.withAuth(apiClient.getDonations, params),
    
    // Hedera
    getHederaAccount: () => 
      apiHandler.withAuth(apiClient.getHederaAccount),
    getTokens: () => 
      apiHandler.withAuth(apiClient.getTokens),
    
    // Rewards
    getRewards: () => 
      apiHandler.withAuth(apiClient.getRewards),
    redeemReward: (rewardId) => 
      apiHandler.withAuth(apiClient.redeemReward, rewardId),
    
    // User
    getUserProfile: () => 
      apiHandler.withAuth(apiClient.getUserProfile),
    getUserStats: () => 
      apiHandler.withAuth(apiClient.getUserStats),
    
    // Upload
    uploadImage: (file) => 
      apiHandler.withAuth(apiClient.uploadImage, file),
  };
};