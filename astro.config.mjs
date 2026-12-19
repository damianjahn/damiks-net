// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://damiks.net',
  output: 'static',
  trailingSlash: 'never',
});
