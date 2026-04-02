// Auth Types
export interface TokenObtainPair {
  access: string;
  refresh: string;
}

export interface TokenRefresh {
  access: string;
}

export interface AuthResponse extends TokenObtainPair { }

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
}

// User & Profile Types
export interface UserProfile {
  id: number;
  username: string;
  email: string;
  full_name?: string;
  bio?: string;
  avatar_url?: string;
  avatar?: string; // Alias for avatar_url
  cover_photo?: string;
  favorite_genres?: string[];
  created_at: string;
}

export type User = UserProfile;

// Movie Types
export interface Video {
  id: string;
  key: string;
  site: string;
  type: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  poster_path?: string;
  backdrop_path?: string;
  poster_url?: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  match_score?: number;
  user_rating?: number;
  adult?: boolean;
}

export interface MovieMetadata extends Movie {
  runtime: number;
  genres: Genre[];
  tagline?: string;
  status: string;
  videos?: {
    results: Video[];
  };
}

export type MovieDetail = MovieMetadata;

export interface MovieMetadataList {
  count: number;
  next: string | null;
  previous: string | null;
  results: MovieMetadata[];
}

export interface MovieMatchScore {
  movie_id: number;
  match_score: number;
  reasons: string[];
}

// Playlist Types
export interface Playlist {
  id: number;
  name: string;
  description?: string;
  is_public: boolean;
  visibility?: 'public' | 'private'; // Backend may use visibility string
  owner?: number;
  owner_username?: string;
  movies: Movie[];
  movie_count?: number;
  created_at: string;
  updated_at: string;
}

export interface PlaylistList {
  count: number;
  next: string | null;
  previous: string | null;
  results: Playlist[];
}

// Rating Types
export interface Rating {
  id: number;
  user: number;
  username: string;
  movie: number;
  movie_title: string;
  score: number;
  review?: string;
  created_at: string;
}

export interface RatingCreate {
  movie: number;
  score: number;
  review?: string;
}
