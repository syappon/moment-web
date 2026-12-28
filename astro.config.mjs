import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 公開先。ドメインを変えるときは README の手順を見る
const site = process.env.SITE_URL ?? 'https://moment-sound.com';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // 以前の Artists ページは Bio に移した
  redirects: { '/artists/': `${base.replace(/\/?$/, '/')}bio/` },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/embed/') })],
});
