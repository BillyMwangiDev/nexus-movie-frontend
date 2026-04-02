import { apiClient } from './api.client';
import { User } from '../types';

export const ProfileService = {
  async list(): Promise<User[]> {
    const response = await apiClient.get('/profiles/');
    return response.data;
  },

  async create(data: Partial<User>): Promise<User> {
    const response = await apiClient.post('/profiles/', data);
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await apiClient.get('/profiles/me/');
    return response.data;
  },

  async updateMe(data: Partial<User>): Promise<User> {
    const response = await apiClient.put('/profiles/me/', data);
    return response.data;
  },

  async patchMe(data: Partial<User>): Promise<User> {
    const response = await apiClient.patch('/profiles/me/', data);
    return response.data;
  },

  async getStats(): Promise<any> {
    const response = await apiClient.get('/profiles/stats/');
    return response.data;
  },

  async read(id: number): Promise<User> {
    const response = await apiClient.get(`/profiles/${id}/`);
    return response.data;
  },

  async update(id: number, data: Partial<User>): Promise<User> {
    const response = await apiClient.put(`/profiles/${id}/`, data);
    return response.data;
  },

  async partialUpdate(id: number, data: Partial<User>): Promise<User> {
    const response = await apiClient.patch(`/profiles/${id}/`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/profiles/${id}/`);
  }
};
