import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.murdo.ch',
  // Every click was a cold navigation. Start fetching a page as soon as the
  // pointer touches its link, so the click lands on something already cached.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  // Astro 7 defaults to the Sätteri markdown processor. We stay on unified by
  // choice now rather than necessity: astro-embed, which could not load under
  // Sätteri, is gone. Switching processors would re-render every post, so it
  // is a deliberate change to make on its own, not a side effect of this one.
  markdown: {
    processor: unified(),
  },
  integrations: [
    mdx(),
    sitemap()
  ],
  output: 'static'
});
