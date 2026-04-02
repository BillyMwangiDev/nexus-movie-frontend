import { apiClient } from './api.client';
import { Playlist, Movie } from '../types';

export const PlaylistService = {
  async list(): Promise<Playlist[]> {
    const response = await apiClient.get('/playlists/');
    // Handle both paginated and non-paginated responses gracefully
    if (response.data && response.data.results && Array.isArray(response.data.results)) {
      return response.data.results;
    }
    return Array.isArray(response.data) ? response.data : [];
  },

  async create(data: { name: string; description?: string; is_public?: boolean }): Promise<Playlist> {
    const response = await apiClient.post('/playlists/', data);
    return response.data;
  },

  async getById(id: number): Promise<Playlist> {
    return this.read(id);
  },

  async read(id: number): Promise<Playlist> {
    const response = await apiClient.get(`/playlists/${id}/`);
    return response.data;
  },

  async update(id: number, data: Partial<Playlist>): Promise<Playlist> {
    const response = await apiClient.put(`/playlists/${id}/`, data);
    return response.data;
  },

  async partialUpdate(id: number, data: Partial<Playlist>): Promise<Playlist> {
    const response = await apiClient.patch(`/playlists/${id}/`, data);
    return response.data;
  },

  async addMovie(playlistId: number, movieId: number): Promise<Playlist> {
    const playlist = await this.read(playlistId);
    const movieIds = playlist.movies.map((m: Movie) => m.id);
    if (!movieIds.includes(movieId)) {
      movieIds.push(movieId);
    }
    return this.partialUpdate(playlistId, { movies: movieIds as any });
  },

  async removeMovie(playlistId: number, movieId: number): Promise<Playlist> {
    const playlist = await this.read(playlistId);
    const movieIds = playlist.movies.map((m: Movie) => m.id).filter((id: number) => id !== movieId);
    return this.partialUpdate(playlistId, { movies: movieIds as any });
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/playlists/${id}/`);
  }
};
