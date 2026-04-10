import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    timeout: 10000,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' }
});

// Request interceptor


const getToken = () => {
    if (typeof window !== 'undefined') {
        return JSON.parse(localStorage.getItem('token'));
    }
}

api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


export default api;