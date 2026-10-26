import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  // Project site: https://pudgynator.github.io/portfolio/
  // Local dev stays at the root.
  base: process.env.GITHUB_ACTIONS ? "/portfolio/" : "/",
  plugins: [react(), tailwindcss()],
});
