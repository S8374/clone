/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "../api";


export const authService = {
    async login(credentials: any): Promise<any> {
        const response = await api.post('/auth/login', credentials);
        return response.data;
    },
    async register(credentials: any): Promise<any> {
        const response = await api.post('/auth/register', credentials);
        return response.data;
    },
    async generateStudentId(credentials: any): Promise<any> {
        const response = await api.get('/auth/student-id', credentials);
        return response.data;
    },
    async logOut(credentials: any): Promise<any> {
        const response = await api.post('/auth/logout', credentials);
        return response.data;
    },
    async me(credentials: any): Promise<any> {
        const response = await api.get('/auth/profile', credentials);
        return response.data;
    },
    async changePassword(credentials: any): Promise<any> {
        const response = await api.get('/auth/change-password', credentials);
        return response.data;
    },
};