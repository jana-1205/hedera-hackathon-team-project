// Centralized API client for all frontend-backend communication
class ApiClient {
  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    };
  }

  // Get auth token from localStorage
  getToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  // Get auth headers
  getAuthHeaders() {
    const token = this.getToken();
    return {
      ...this.defaultHeaders,
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    };
  }

  // Handle API response
  async handleResponse(response) {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({
        error: `HTTP error! status: ${response.status}`
      }));
      
      throw new Error(errorData.error || `API error: ${response.status}`);
    }
    
    return response.json();
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      ...options,
      headers: {
        ...this.getAuthHeaders(),
        ...options.headers,
      },
    };

    try {
      console.log(`🔄 API Call: ${options.method || 'GET'} ${url}`);
      const response = await fetch(url, config);
      return await this.handleResponse(response);
    } catch (error) {
      console.error('❌ API Request failed:', error);
      throw error;
    }
  }

  // HTTP method shortcuts
  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async patch(endpoint, data) {
    return this.request(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }

  // Auth-specific methods
  async login(email, password) {
    return this.post('/api/auth/login', { email, password });
  }

  async register(userData) {
    return this.post('/api/auth/register', userData);
  }

  async getCurrentUser() {
    return this.get('/api/auth/me');
  }

  // Donation methods
  async createDonation(donationData) {
    return this.post('/api/donations', donationData);
  }

  async getDonations(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.get(`/api/donations?${queryString}`);
  }

  // Hedera methods
  async getHederaAccount() {
    return this.get('/api/hedera/account');
  }

  async getTokens() {
    return this.get('/api/hedera/tokens');
  }

  // Reward methods
  async getRewards() {
    return this.get('/api/rewards');
  }

  async redeemReward(rewardId) {
    return this.post(`/api/rewards/${rewardId}/redeem`);
  }

  // User methods
  async getUserProfile() {
    return this.get('/api/user/profile');
  }

  async getUserStats() {
    return this.get('/api/stats');
  }

  // Upload methods
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${this.baseURL}/api/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.getToken()}`,
      },
      body: formData,
    });

    return this.handleResponse(response);
  }
}

// Create singleton instance
const apiClient = new ApiClient();
export default apiClient;