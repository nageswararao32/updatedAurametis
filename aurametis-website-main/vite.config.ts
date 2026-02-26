import path from 'path'; 
import { defineConfig, loadEnv } from 'vite'; 
import react from '@vitejs/plugin-react'; 
import tailwindcss from '@tailwindcss/vite'; // Add this import

export default defineConfig(({ mode }) => { 
  const env = loadEnv(mode, '.', ''); 
  return { 
    server: { port: 3002, host: '0.0.0.0' }, 
    base: '/',
    plugins: [
      react(),
      tailwindcss() // Add the plugin here
    ],
  }; 
});