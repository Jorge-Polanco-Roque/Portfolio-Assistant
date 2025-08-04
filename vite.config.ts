import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      server: {
        proxy: {
          '/api/yahoo': {
            target: 'https://query1.finance.yahoo.com',
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api\/yahoo/, ''),
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
          },
          '/api/reddit': {
            target: 'https://www.reddit.com',
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api\/reddit/, ''),
            headers: {
              'User-Agent': 'Portfolio-Assistant/1.0'
            }
          },
          '/api/hackernews': {
            target: 'https://hacker-news.firebaseio.com',
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api\/hackernews/, ''),
            headers: {
              'User-Agent': 'Portfolio-Assistant/1.0'
            }
          },
        }
      }
    };
});
