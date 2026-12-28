import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 公開先。独自ドメインにするときは、site を新しいドメイン、base を '/' に変える（README 参照）
const site = process.env.SITE_URL ?? 'https://syappon.github.io';
const base = process.env.BASE_PATH ?? '/moment-web/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/embed/') })],
});
