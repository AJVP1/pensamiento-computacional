import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/", // dominio propio (microeconomia2.com)
  plugins: [react(), tailwindcss()],
});
