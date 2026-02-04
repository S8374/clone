/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "../api";


export const classService = {
    async deleteAnnouncement(credentials: any): Promise<any> {
        const response = await api.post('/auth/login', credentials);
        return response.data;
    }
};