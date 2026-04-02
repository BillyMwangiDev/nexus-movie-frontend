import { createBrowserRouter, ScrollRestoration } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Discovery } from './pages/Discovery';
import { AIRecommendations } from './pages/AIRecommendation';
import { Playlists } from './pages/Playlist';
import { PlaylistDetail } from './pages/PlaylistDetail';
import { Profile } from './pages/Profile';
import { NotFound } from './pages/NotFound';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { MovieDetail } from './pages/MovieDetail';
import { Settings } from './pages/Settings';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/',
    element: (
      <>
        {/* Forces the window to the top on every route change */}
        <ScrollRestoration />
        <Layout />
      </>
    ),
    errorElement: <NotFound />, // Catch-all for routing errors
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'movies/:id',
        element: <MovieDetail />
      },
      {
        path: 'discovery',
        element: <Discovery />
      },
      {
        path: 'ai-recommendations',
        element: <AIRecommendations />
      },
      {
        path: 'playlists',
        element: <Playlists />
      },
      {
        path: 'playlists/:id',
        element: <PlaylistDetail />
      },
      {
        path: 'profile',
        element: <Profile />
      },
      {
        path: 'settings',
        element: <Settings />
      },
      {
        path: '*',
        element: <NotFound />
      },
    ],
  },
]);
