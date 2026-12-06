import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// BASE_PATH is "/" once the site is served on shapemarket.fr.
// It is set to "/shape-paris-elegance/" only for the github.io preview.
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
