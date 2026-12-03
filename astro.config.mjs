// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Domaine définitif (interieurdesigntahiti.com), DNS et certificat SSL actifs.
  // Sert de base aux URLs canoniques, aux balises Open Graph (SEO) et au
  // sitemap généré automatiquement (@astrojs/sitemap, voir integrations).
  site: 'https://www.interieurdesigntahiti.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Vite rejette par défaut les requêtes dont l'en-tête Host n'est pas
      // reconnu (protection anti DNS-rebinding) — bloque donc l'accès via un
      // tunnel (localtunnel, ngrok...) dont le Host est un sous-domaine
      // externe. À restreindre à une liste précise si le dev server est un
      // jour exposé au-delà d'un usage ponctuel de partage de maquette.
      allowedHosts: true
    }
  }
});