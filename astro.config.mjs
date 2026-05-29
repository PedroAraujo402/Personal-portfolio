// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Troque pela URL final do seu dominio quando publicar (importante para SEO/sitemap).
  site: 'https://pedroaugusto.com',
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    // Inlina o CSS critico no <head> -> elimina render-blocking e maximiza o score do PageSpeed.
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
