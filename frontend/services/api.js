import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// API base URL - dynamic configuration for different environments
import { Platform } from 'react-native';
import Constants from 'expo-constants';

const getApiBaseUrl = () => {
  if (Platform.OS === 'web') {
    // For web development, use localhost
    return 'http://localhost:8001';
  } else {
    // For physical devices, use the computer's IP address
    // Replace this with your actual computer IP address on your local network
    // You can find it by running 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux)
    return 'http://172.20.10.3:8001'; // Replace YOUR_ACTUAL_IP with your computer's IP
  }
};

const API_BASE_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, remove it
      await AsyncStorage.removeItem('access_token');
      // Could trigger logout here
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  
  login: async (credentials) => {
    const formData = new FormData();
    formData.append('username', credentials.username);
    formData.append('password', credentials.password);
    
    const response = await api.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    
    if (response.data.access_token) {
      await AsyncStorage.setItem('access_token', response.data.access_token);
    }
    
    return response;
  },
  
  getCurrentUser: () => api.get('/auth/me'),
  
  updateProfile: (profileData) => api.put('/auth/me/profile', profileData),
  
  logout: async () => {
    await AsyncStorage.removeItem('access_token');
  },
};

export default api;