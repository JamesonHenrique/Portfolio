import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jamesonhenrique-portfolio.vercel.app',
  output: 'static',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
