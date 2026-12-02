import tailwindcss from '@tailwindcss/postcss';
import vinext from 'vinext';
import { defineConfig } from 'vite';

const flag = (name: string) =>
  JSON.stringify(process.env[name] === '1' ? '1' : '0');

export default defineConfig({
  define: {
    'process.env.NEXT_PUBLIC_BASE_PATH': JSON.stringify(
      (process.env.PAGES_BASE_PATH || '').replace(/\/$/, ''),
    ),
    // Off unless a build script opts in; see app/edition.ts.
    'process.env.NEXT_PUBLIC_ATLAS_LIBRARY': flag('ATLAS_LIBRARY'),
    'process.env.NEXT_PUBLIC_ATLAS_PRIVATE': flag('ATLAS_PRIVATE'),
    // Owner's own material (Dorn course, personal plan): never in a sold cohort build.
    'process.env.NEXT_PUBLIC_ATLAS_OWNER': flag('ATLAS_OWNER'),
    // Contact behind "Request a licence" on the providers page (e-mail or https link).
    'process.env.NEXT_PUBLIC_SALES_CONTACT': JSON.stringify(
      process.env.ATLAS_SALES_CONTACT ?? '',
    ),
  },
  css: { postcss: { plugins: [tailwindcss()] } },
  plugins: [vinext()],
});
