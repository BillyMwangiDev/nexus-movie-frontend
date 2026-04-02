// Mock Data for Nexus Movie Frontend

export const trendingMovies = [
  { id: 1, title: "Interstellar", poster_path: "/gEU2QniE6E77NI6vCU679yvCAnV.jpg", match_score: 98, user_rating: 4.8, genre: 'Sci-Fi' },
  { id: 2, title: "Inception", poster_path: "/edv5CZvfkjSfmzM0W0Myn9I6vcC.jpg", match_score: 95, user_rating: 4.7, genre: 'Sci-Fi' },
  { id: 3, title: "The Dark Knight", poster_path: "/qJ2tW6WMUDp9aqmUv9qCcSSTSBr.jpg", match_score: 92, user_rating: 4.9, genre: 'Action' },
  { id: 4, title: "Dune: Part Two", poster_path: "/czembS0RhiERbtNR7T5nOv7q2YZ.jpg", match_score: 97, user_rating: 4.8, genre: 'Sci-Fi' },
  { id: 5, title: "Blade Runner 2049", poster_path: "/gajva2L0rQ6SvyvNowYvAgVCunC.jpg", match_score: 89, user_rating: 4.5, genre: 'Sci-Fi' },
  { id: 6, title: "Arrival", poster_path: "/x2FJpSyM9lsrjS3KWdn6oEtY7Xp.jpg", match_score: 94, user_rating: 4.6, genre: 'Sci-Fi' },
];

export const recommendedMovies = [
  { id: 7, title: "The Matrix", poster_path: "/f89U3Y9S7zV2n2CmsS0pXZgpTrQ.jpg", match_score: 99, user_rating: 4.8, genre: 'Sci-Fi' },
  { id: 8, title: "Tenet", poster_path: "/aO9Uabj6HuYstE4TS9PaYwYpGsL.jpg", match_score: 85, user_rating: 3.9, genre: 'Action' },
  { id: 9, title: "Ex Machina", poster_path: "/6O59S68UEnpEn9z7Y0mNo3YpTEn.jpg", match_score: 88, user_rating: 4.4, genre: 'Sci-Fi' },
  { id: 10, title: "The Martian", poster_path: "/v66fXpSshY93qC7p5fC0rUaY0S0.jpg", match_score: 91, user_rating: 4.5, genre: 'Sci-Fi' },
];

export const topRatedMovies = [
  { id: 11, title: "The Shawshank Redemption", poster_path: "/q6y0Go1tsMn3zaSMC6z6fKy0AIp.jpg", match_score: 80, user_rating: 4.9, genre: 'Drama' },
  { id: 12, title: "The Godfather", poster_path: "/3bhkrjRseERaYn6LdsGbZ1Y97qu.jpg", match_score: 75, user_rating: 4.9, genre: 'Drama' },
  { id: 13, title: "Pulp Fiction", poster_path: "/d5iIl9h9btztp9qxccFvUD69QvT.jpg", match_score: 78, user_rating: 4.8, genre: 'Action' },
];

export const allMovies = [...trendingMovies, ...recommendedMovies, ...topRatedMovies];

export const aiPicksMovies = recommendedMovies;
export const hiddenGemsMovies = trendingMovies.slice(3);

export const playlists = [
  {
    id: "1",
    title: "Late Night Sci-Fi",
    movieCount: 12,
    lastUpdated: "2 hours ago",
    posters: [
      "https://images.unsplash.com/photo-1542204172-3c138af79813?auto=format&fit=crop&q=80&w=200",
      "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&q=80&w=200"
    ]
  },
  {
    id: "2",
    title: "Action Marathon",
    movieCount: 8,
    lastUpdated: "1 day ago",
    posters: [
      "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&q=80&w=200"
    ]
  }
];

export const moviePosters = [
  "https://image.tmdb.org/t/p/w200/gEU2QniE6E77NI6vCU679yvCAnV.jpg",
  "https://image.tmdb.org/t/p/w200/edv5CZvfkjSfmzM0W0Myn9I6vcC.jpg",
  "https://image.tmdb.org/t/p/w200/qJ2tW6WMUDp9aqmUv9qCcSSTSBr.jpg",
  "https://image.tmdb.org/t/p/w200/czembS0RhiERbtNR7T5nOv7q2YZ.jpg"
];

export const watchHistoryData = [
  { name: 'Jan', movies: 12 },
  { name: 'Feb', movies: 18 },
  { name: 'Mar', movies: 15 },
  { name: 'Apr', movies: 25 },
  { name: 'May', movies: 20 },
  { name: 'Jun', movies: 30 },
];

export const watchTimeData = [
  { name: 'Mon', hours: 2.5 },
  { name: 'Tue', hours: 4.1 },
  { name: 'Wed', hours: 3.2 },
  { name: 'Thu', hours: 1.8 },
  { name: 'Fri', hours: 5.4 },
  { name: 'Sat', hours: 7.2 },
  { name: 'Sun', hours: 6.5 },
];

export const achievements = [
  { id: 1, title: 'Early Adopter', icon: '🚀', unlocked: true },
  { id: 2, title: 'Sci-Fi Master', icon: '🔭', unlocked: true },
  { id: 3, title: 'Critic', icon: '✍️', unlocked: false },
  { id: 4, title: 'Playlist Curantor', icon: '📁', unlocked: true },
  { id: 5, title: 'Social Butterfly', icon: '🦋', unlocked: false },
  { id: 6, title: 'Marathon Runner', icon: '🏃', unlocked: true },
];

export const recentActivity = [
  { id: 1, movie: 'Interstellar', action: 'Watched', time: '2 hours ago' },
  { id: 2, movie: 'Inception', action: 'Added to Playlist', time: '1 day ago' },
  { id: 3, movie: 'The Matrix', action: 'Rated 5 Stars', time: '3 days ago' },
];
