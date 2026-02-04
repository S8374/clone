/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "../api";

export const announcementService = {
  async createAnnouncement(data: any): Promise<any> {
    const response = await api.post('/announcements', data);
    return response.data.data;
  },

  async getAnnouncements(params?: any): Promise<any> {
    const response = await api.get('/announcements', { params });
    return response.data;
  },
  async deleteAnnouncement(id: string | number): Promise<any> {
    const response = await api.delete(`/announcements/${id}`);
    return response.data;
  },
};