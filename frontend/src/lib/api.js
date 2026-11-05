import axios from 'axios';

// In production, default to relative path '' (same-origin on Render) unless VITE_API_URL is explicitly set.
// In development, default to local backend 'http://localhost:5000'.
export const API_BASE = 
  import.meta.env.VITE_API_URL !== undefined 
    ? import.meta.env.VITE_API_URL 
    : (import.meta.env.DEV ? 'http://localhost:5000' : '');

const api = axios.create({ 
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
