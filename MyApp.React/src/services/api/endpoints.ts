// src/services/api/endpoints.ts

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/v1/Auth/Email',  // Matches your backend route
    REGISTER: '/v1/Auth/Register',
    LOGOUT: '/v1/Auth/Logout',
    REFRESH: '/v1/Auth/Refresh',
    FORGOT_PASSWORD: '/v1/Auth/ForgotPassword',
    RESET_PASSWORD: '/v1/Auth/ResetPassword',
    ME: '/v1/Auth/Me',
  },
  // ... rest of your endpoints
}