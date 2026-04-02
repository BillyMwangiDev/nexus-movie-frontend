import { apiClient } from './api.client';

export interface UserStats {
  total_watch_time: number;
  favorite_genres: { genre: string; count: number }[];
  movies_watched: number;
}

export const UserService = {

  async getStats(): Promise<any> {
    const response = await apiClient.get('/profiles/stats/');
    // Swagger shows /profiles/stats/ returns a paginated list of UserProfile objects
    // We take the first result since 'stats' for 'me' is usually filtered or implicitly for the auth user
    return response.data.results?.[0] || response.data;
  },

  async getHistory(): Promise<{ results: any[] }> {
    // Note: History endpoint not explicitly found in Swagger UI provided.
    // Keeping as empty results to prevent runtime errors.
    return { results: [] };
  },

  async updateProfile(data: any): Promise<any> {
    // Swagger uses PATCH /profiles/me/
    // Fields expected: favorite_genres, bio, avatar_url
    const response = await apiClient.patch('/profiles/me/', data);
    return response.data;
  },

  async getProfile(): Promise<any> {
    // Swagger shows GET /profiles/me/ returns a paginated list
    const response = await apiClient.get('/profiles/me/');
    return response.data.results?.[0] || response.data;
  }
};
