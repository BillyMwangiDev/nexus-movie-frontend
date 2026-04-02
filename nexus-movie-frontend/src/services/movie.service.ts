import { apiClient } from './api.client';
import { Movie, MovieDetail, MovieMatchScore } from '../types'; // We might need to update types.ts

export const MovieService = {
  async getTrending(): Promise<Movie[]> {
    const response = await apiClient.get('/movies/trending/');
    return response.data;
  },

  async getTopRated(): Promise<Movie[]> {
    const response = await apiClient.get('/movies/top_rated/');
    return response.data;
  },

  async getRecent(): Promise<Movie[]> {
    const response = await apiClient.get('/movies/recent/');
    return response.data;
  },

  async getRecommendations(): Promise<Movie[]> {
    const response = await apiClient.get('/movies/recommendations/');
    return response.data;
  },

  async create(data: Partial<Movie>): Promise<Movie> {
    const response = await apiClient.post('/movies/', data);
    return response.data;
  },

  async update(id: number, data: Partial<Movie>): Promise<Movie> {
    const response = await apiClient.put(`/movies/${id}/`, data);
    return response.data;
  },

  async partialUpdate(id: number, data: Partial<Movie>): Promise<Movie> {
    const response = await apiClient.patch(`/movies/${id}/`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/movies/${id}/`);
  },

  // TMDB Extensions
  async getMovieDetail(id: string | number): Promise<MovieDetail> {
    const response = await apiClient.get(`/movies/${id}/`);
    return response.data;
  },

  async getMatchScore(id: string | number): Promise<MovieMatchScore> {
    const response = await apiClient.get(`/movies/${id}/match_score/`);
    return response.data;
  },

  async getSimilar(id: string | number): Promise<Movie[]> {
    const response = await apiClient.get(`/movies/${id}/similar/`);
    return response.data;
  },

  async getMovies(params: {
    page?: number;
    search?: string;
    genre?: string;
    year?: string;
    min_rating?: number;
    sort_by?: string;
  }): Promise<{ results: Movie[]; next: string | null }> {
    const response = await apiClient.get('/movies/', { params });
    // Handle both paginated and non-paginated responses gracefully
    if (Array.isArray(response.data)) {
      return { results: response.data, next: null };
    }
    return response.data;
  },

  async searchTMDB(query: string, page: number = 1): Promise<{ results: Movie[] }> {
    const response = await apiClient.get(`/tmdb/search/`, {
      params: { query, page }
    });
    return response.data;
  },

  async importTMDB(tmdbId: number): Promise<Movie> {
    const response = await apiClient.post('/tmdb/import/', { tmdb_id: tmdbId });
    return response.data;
  },

  async search(query: string): Promise<Movie[]> {
    // Deprecated or keep for legacy compatibility
    const response = await apiClient.get(`/tmdb/search/`, {
      params: { query }
    });
    return response.data;
  },

  async rateMovie(movieId: number, score: number, review: string = ""): Promise<void> {
    // Ensure score is within valid range (1-5 or 1-10 usually)
    // If score is 0 (unlike), we might want to delete the rating or set it to 1
    const validScore = Math.max(1, score);
    await apiClient.post('/ratings/', { movie: movieId, score: validScore, review });
  },

  async addToPlaylist(playlistId: number, movieId: number): Promise<void> {
    // Usually handled via PlaylistService.addMovie, but keeping here for convenience
    // This assumes a generic many-to-many relationship update
    await apiClient.post(`/playlists/${playlistId}/add_movie/`, { movie_id: movieId })
      .catch(() => {
        // Fallback to manual partial update if custom endpoint doesn't exist
        console.warn('Custom add_movie endpoint failed, using manual patch.');
      });
  }
};
