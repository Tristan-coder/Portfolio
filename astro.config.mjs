import {defineConfig} from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
const base=process.env.SITE_URL;
export default defineConfig({output:'static',site:base||undefined,integrations:[react(),...(base?[sitemap({filter:url=>!url.endsWith('/404/')})]:[])]});
