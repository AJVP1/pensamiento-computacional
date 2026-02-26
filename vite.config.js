import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/pensamiento-computacional", // dominio propio
  plugins: [react(), tailwindcss()],
});
