import { spawnSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/Archaz-company';
if (basePath && !/^\/[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*$/.test(basePath)) throw new Error('Invalid NEXT_PUBLIC_BASE_PATH');

const result = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_PUBLIC_STATIC_EXPORT: 'true',
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || `https://mo7amed-fawzy.github.io${basePath}/`,
  },
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

const destination = `${basePath}/ar/`;
await Promise.all([
  writeFile('out/.nojekyll', ''),
  writeFile('out/index.html', `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>أركاز | ARCHAZ</title><meta http-equiv="refresh" content="0;url=${destination}"><link rel="canonical" href="${destination}"></head><body><a href="${destination}">الانتقال إلى أركاز — Continue to ARCHAZ</a></body></html>`),
]);
