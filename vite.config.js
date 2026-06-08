import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" makes asset paths relative, so the build works on GitHub Pages
// no matter what the repo is called — you never have to edit this line.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
