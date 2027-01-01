// @ts-check

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import path from 'path';

const siteUrl =
	process.env.PUBLIC_SITE_URL?.trim() ||
	(process.env.CF_SITE_HOST?.trim()
		? `https://${process.env.CF_SITE_HOST.trim()}`
		: 'https://barrelwisdom.com');

// https://astro.build/config
export default defineConfig({
	site: siteUrl,
  integrations: [sitemap()],
  vite: {
    resolve: {
      alias: {
        '@components': path.resolve('./src/components'),
        '@layouts': path.resolve('./src/layouts'),
        '@styles': path.resolve('./src/styles'),
        '@app': path.resolve('./src'),
      }
    }
  },
});
