import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import movies from './api/movies.js';

export default defineConfig(({ mode }) => {
  const { OMDB_API_KEY } = loadEnv(mode, process.cwd(), 'OMDB_');

  function attachApi(server) {
    server.middlewares.use('/api/movies', (req, res) => movies(req, res, OMDB_API_KEY));
  }

  return {
    plugins: [
      react(),
      {
        name: 'movie-api',
        configureServer: attachApi,
        configurePreviewServer: attachApi,
      },
    ],
  };
});
