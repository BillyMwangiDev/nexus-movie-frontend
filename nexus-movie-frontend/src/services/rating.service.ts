import { apiClient } from './api.client';

export interface Rating {
  id: number;
  movie: number;
  score: number;
  review?: string;
  created_at: string;
}

export const RatingService = {
  async list(): Promise<Rating[]> {
    const response = await apiClient.get('/ratings/');
    return response.data;
  },

  async create(data: { movie: number; score: number; review?: string }): Promise<Rating> {
    const response = await apiClient.post('/ratings/', data);
    return response.data;
  },

  async read(id: number): Promise<Rating> {
    const response = await apiClient.get(`/ratings/${id}/`);
    return response.data;
  },

  async update(id: number, data: { score: number; review?: string }): Promise<Rating> {
    const response = await apiClient.put(`/ratings/${id}/`, data);
    return response.data;
  },

  async partialUpdate(id: number, data: { score?: number; review?: string }): Promise<Rating> {
    const response = await apiClient.patch(`/ratings/${id}/`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/ratings/${id}/`);
  }
};
