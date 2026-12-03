// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import path from 'path';

const siteUrl =
	process.env.PUBLIC_SITE_URL?.trim() ||
	(process.env.CF_SITE_HOST?.trim()
		? `https://${process.env.CF_SITE_HOST.trim()}`
		: 'https://test.barrelwisdom.com');

// https://astro.build/config
export default defineConfig({
	site: siteUrl,
  integrations: [mdx(), sitemap()],
  vite: {
    resolve: {
      alias: {
        '@components': path.resolve('./src/components'),
        '@layouts': path.resolve('./src/layouts'),
        '@styles': path.resolve('./src/styles'),
        '@app': path.resolve('./src'),
      }
    },
    server: {
     proxy: {
        '^/media': {
          target: 'https://media.barrelwisdom.com/file/barrelwisdom',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/media/, ''),
        },
      },
    },
  },
});
