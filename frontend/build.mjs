import * as esbuild from 'esbuild';
import { cp, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
const options = {
  entryPoints: ['src/index.js'],
  outfile: 'dist/static/site.js',
  bundle: true,
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  alias: { '@': resolve('src') },
  minify: true,
  define: Object.fromEntries(Object.entries({
    NODE_ENV: 'production',
    PUBLIC_URL: '',
    REACT_APP_BACKEND_URL: process.env.REACT_APP_BACKEND_URL || '',
    REACT_APP_BMRCL_LIVE_URL: process.env.REACT_APP_BMRCL_LIVE_URL || ''
  }).map(([key, value]) => ['process.env.' + key, JSON.stringify(value)]))
};
if (process.argv.includes('--serve')) {
  const context = await esbuild.context(options);
  await context.watch();
  const {port} = await context.serve({ servedir: 'dist', host:'127.0.0.1', port: Number(process.env.PORT || 4173) });
  console.log('MGRD is running at http://127.0.0.1:' + port);
} else {
  await esbuild.build(options);
}
