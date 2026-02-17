import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const sendOTP = (email) => axios.post(`${API_URL}/auth/send-otp`, { email });

export const signup = (data) => axios.post(`${API_URL}/auth/signup`, data);

export const login = (data) => axios.post(`${API_URL}/auth/login`, data);

export const getStats = () => axios.get(`${API_URL}/stats`);

export const trackResume = (templateUsed) => 
  axios.post(`${API_URL}/resume/track`, { templateUsed });

export const submitFeedback = (data) => axios.post(`${API_URL}/feedback`, data);
