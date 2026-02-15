import axios from 'axios';
import type { User } from '../types';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const userApi = {
    getAll: () => api.get<User[]>('/users'),
    create: (data: Partial<User>) => api.post<User>('/users', data),
    update: (id: string, data: Partial<User>) => api.patch<User>(`/users/${id}`, data),
    delete: (id: string) => api.delete(`/users/${id}`),
};

export const authApi = {
    login: (credentials: unknown) => api.post('/auth/login', credentials),
};

export const profileApi = {
    getAll: () => api.get('/profiles'),
    getOne: (id: string) => api.get(`/profiles/${id}`),
    create: (data: unknown) => api.post('/profiles', data),
    update: (id: string, data: unknown) => api.patch(`/profiles/${id}`, data),
    delete: (id: string) => api.delete(`/profiles/${id}`),
};

export default api;
