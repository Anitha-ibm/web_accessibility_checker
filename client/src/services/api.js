import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Check accessibility of a webpage
 */
export const checkAccessibility = async (url) => {
  try {
    const response = await api.post('/check-accessibility', { url });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Failed to check accessibility');
    } else if (error.request) {
      throw new Error('No response from server. Please ensure the backend is running.');
    } else {
      throw new Error('Failed to send request');
    }
  }
};

/**
 * Check API health
 */
export const checkHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Backend server is not responding');
  }
};

/**
 * Check accessibility of uploaded HTML file
 */
export const checkFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append('htmlFile', file);

    const response = await api.post('/check-file', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Failed to check file');
    } else if (error.request) {
      throw new Error('No response from server. Please ensure the backend is running.');
    } else {
      throw new Error('Failed to send request');
    }
  }
};

export default api;

// Made with Bob
