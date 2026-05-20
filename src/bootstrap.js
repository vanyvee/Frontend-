import axios from 'axios';
window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// Base URL for when real API is ready — swap this out later
// window.axios.defaults.baseURL = 'https://your-api.com';
