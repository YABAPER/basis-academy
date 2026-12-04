import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://yabaper.github.io',
  base: '/basis-academy',
  output: 'static',
  integrations: [
    tailwind(),
    mdx({
      remarkPlugins: [],
      rehypePlugins: [],
    }),
    // sitemap() - disabled due to build issue
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
    syntaxHighlight: 'shiki',
  },
  vite: {
    optimizeDeps: {
      include: ['katex'],
    },
  },
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});