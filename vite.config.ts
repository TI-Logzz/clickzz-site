import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { heroShell } from './hero-shell.ts'

// https://vite.dev/config/
export default defineConfig({
  // Caminhos relativos: o mesmo build funciona na raiz (Vercel, domínio próprio) e em /clickzz-site/ (GitHub Pages)
  base: './',
  // heroShell: menu e texto do hero já no HTML (primeira pintura no celular sem esperar o JS)
  // tailwindcss: só a página /nova usa (src/nova/nova.css); a home continua com o CSS próprio
  plugins: [react(), tailwindcss(), heroShell()],
  build: {
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL('index.html', import.meta.url)),
        nova: fileURLToPath(new URL('nova/index.html', import.meta.url)),
      },
    },
  },
})
