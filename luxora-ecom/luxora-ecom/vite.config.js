import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Optional proxy - only needed if you want to avoid CORS entirely.
    // Since your Spring Boot has @CrossOrigin, direct calls to localhost:8080 should work.
    // Uncomment the proxy block below if you run into CORS issues:
    //
    // proxy: {
    //   "/api": {
    //     target: "http://localhost:8080",
    //     changeOrigin: true,
    //   },
    // },
  },
});