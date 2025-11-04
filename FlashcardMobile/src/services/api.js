/**
 * API Service for Flashcard App
 * Handles all API communications with the backend
 */

import axios from "axios";

// API Configuration
const API_BASE_URL = __DEV__
  ? "http://192.168.1.106:5017/api" // Development
  : "https://192.168.1.106:5017/api"; // Production

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log only in development
    if (__DEV__) {
      console.error("API Error:", error.message);
    }
    return Promise.reject(error);
  }
);

class ApiService {
  // Helper method for making requests
  async makeRequest(endpoint, options = {}) {
    try {
      const response = await apiClient.request({
        url: endpoint,
        method: options.method || "GET",
        data: options.data,
      });

      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Lists API
  async getLists() {
    return this.makeRequest("/lists");
  }

  async getList(id) {
    return this.makeRequest(`/lists/${id}`);
  }

  async getListWords(id) {
    return this.makeRequest(`/lists/${id}/words`);
  }

  async createList(listData) {
    return this.makeRequest("/lists", {
      method: "POST",
      data: listData,
    });
  }

  // Words API
  async createWord(wordData) {
    return this.makeRequest("/words", {
      method: "POST",
      data: wordData,
    });
  }

  // Auth API
  async login(credentials) {
    return this.makeRequest("/auth/login", {
      method: "POST",
      data: credentials,
    });
  }

  async register(userData) {
    return this.makeRequest("/auth/register", {
      method: "POST",
      data: userData,
    });
  }
}

// Singleton instance
const apiService = new ApiService();
export default apiService;

// Named exports for convenience
export const {
  getLists,
  getList,
  getListWords,
  createList,
  createWord,
  login,
  register,
} = apiService;
