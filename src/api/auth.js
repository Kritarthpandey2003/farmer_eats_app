import axios from 'axios';

const BASE_URL = 'https://sowlab.com/assignment';

const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Accept': 'application/json',
    },
});

export const authAPI = {
    login: async (email, password) => {
        try {
            const response = await apiClient.post('/user/login', {
                email,
                password,
                role: 'farmer',
                device_token: 'dummy_token',
                type: 'email',
                social_id: 'dummy_social_id'
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Social login: sends provider type and social token to Sowlab API
    socialLogin: async (provider, socialId) => {
        try {
            const formData = new FormData();
            formData.append('type', provider);        // 'google', 'facebook', 'apple'
            formData.append('social_id', socialId);   // token from provider
            formData.append('device_token', 'expo_dev_token');
            const response = await apiClient.post('/user/login', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    register: async (formData, config = {}) => {
        try {
            const response = await apiClient.post('/user/register', formData, config);
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    forgotPassword: async (phone) => {
        try {
            const response = await apiClient.post('/user/forgot-password', {
                mobile: phone // The documentation might use phone or mobile. Standard is phone usually.
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    verifyOtp: async (otp) => {
        try {
            const response = await apiClient.post('/user/verify-otp', {
                otp
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    resetPassword: async (token, password, cpassword) => {
        try {
            const response = await apiClient.post('/user/reset-password', {
                token,
                password,
                cpassword
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    }
};
