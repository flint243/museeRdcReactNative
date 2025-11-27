/*
 *   Copyright (c) 2025 
 *   All rights reserved.
 */
import axios from 'axios';
import { getToken } from '../../src/utils/secureStorage';

const api = axios.create({
  baseURL: 'http://10.0.2.2:8000', // <-- change to your Symfony API base URL (no trailing slash)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor that waits for token
api.interceptors.request.use(
  async (config) => {
    // getToken() is async
    const token = await getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
