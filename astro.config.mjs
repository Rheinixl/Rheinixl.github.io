import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://xiaostuartlin.com',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: {
    server: {
      fs: {
        deny: [
          '.env',
          '.env.*',
          '*.{crt,pem,key,pfx,pdf,PDF}',
          '**/.npmrc',
          '**/.git/**',
          '**/[Rr]eference{,s}/**',
          '**/[Pp]rivate/**',
          '**/[Tt]mp/**',
        ],
      },
    },
  },
});
