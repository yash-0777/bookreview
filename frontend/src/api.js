import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});

// Attach the JWT (if any) to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turn an axios error into a message that's safe to show
export const errMsg = (e) =>
  e?.response?.data?.message || (e?.request ? 'Cannot reach the server. Is the backend running?' : e?.message) || 'Something went wrong';

export default API;
