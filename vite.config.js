import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { MOVED, NOT_FOUND, PAGES } from './src/data/meta.js';

const escape = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* Gives every page its own HTML file with its own title and description,
   so addresses like /family open directly on any static host. */
const pagePerRoute = () => {
  let out;
  return {
    name: 'page-per-route',
    apply: 'build',
    configResolved(config) { out = resolve(config.root, config.build.outDir); },
    async closeBundle() {
      const html = await readFile(join(out, 'index.html'), 'utf8');
      const fill = ({ title, description }) => html
        .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
        .replace(/(<meta name="description" content=").*?"/, (_, start) => `${start}${escape(description)}"`);
      const write = async (address, page) => {
        await mkdir(join(out, address), { recursive: true });
        await writeFile(join(out, address, 'index.html'), fill(page));
      };
      for (const page of PAGES) await write(page.id, page);
      /* Old addresses open the app, which then moves the visitor to the new one */
      for (const [from, to] of Object.entries(MOVED)) await write(from, PAGES.find(p => p.id === to));
      await writeFile(join(out, '404.html'), fill(NOT_FOUND));
    }
  };
};

export default defineConfig({ plugins: [react(), tailwindcss(), pagePerRoute()] });
