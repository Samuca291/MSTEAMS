import { readFileSync } from 'node:fs';
import { icons } from './src/figures/controls';
import path from 'path';
import { fileURLToPath } from 'url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const glyphs = Object.fromEntries(
  icons.map((name) => {
    const file = path.resolve(__dirname, 'node_modules/@fluentui/svg-icons/icons', name + '_24_regular.svg');
    return [name, readFileSync(file, 'utf8').replace(/^.*?<svg[^>]*>|<\/svg>\s*$/g, '')];
  }),
);
export default defineConfig({
  define: { __fluent: JSON.stringify(glyphs) },
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
