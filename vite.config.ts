import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// No GitHub Pages o site fica em /Projeto_PWAFE/, por isso a versão final (build) usa esse caminho.
// Em desenvolvimento (npm run dev) continua a abrir na raiz, como antes.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Projeto_PWAFE/' : '/',
  plugins: [react(), tailwindcss()],
}))
