import assert from 'node:assert/strict';
import { access, readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { projects } from '../src/lib/content.ts';
import { navigationSections } from '../src/lib/sections.ts';

const output = path.resolve('out');
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/Archaz-company';

async function verifyLocalUrl(value) {
  if (!value.startsWith('/') || value.startsWith('//')) return;
  const url = new URL(value.replaceAll('&amp;', '&'), 'https://pages.example');
  assert(url.pathname.startsWith(`${basePath}/`), value);
  const filename = path.join(output, decodeURIComponent(url.pathname.slice(basePath.length)));
  const info = await stat(filename);
  if (info.isDirectory()) await access(path.join(filename, 'index.html'));
}

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(entry => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? files(filename) : [filename];
  }));
  return nested.flat();
}

test('Pages entry, locales and legacy destinations are exported', async () => {
  await access(path.join(output, '.nojekyll'));
  await access(path.join(output, '404.html'));
  const entry = await readFile(path.join(output, 'index.html'), 'utf8');
  assert(entry.includes(`content="0;url=${basePath}/ar/"`));
  for (const locale of ['ar', 'en']) {
    const markup = await readFile(path.join(output, locale, 'index.html'), 'utf8');
    assert(markup.includes(`lang="${locale}"`));
    assert(markup.includes(`dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`));
    const shareImage = markup.match(/<meta property="og:image" content="([^"]+)"/);
    assert(shareImage);
    await verifyLocalUrl(new URL(shareImage[1]).pathname);
    for (const { id } of navigationSections) assert(markup.includes(`href="${basePath}/${locale}/#${id}"`));
    for (const project of projects) {
      assert(markup.includes(`href="${basePath}/${locale}/?project=${project.slug}#work"`));
      await access(path.join(output, locale, 'projects', project.slug, 'index.html'));
    }
    for (const route of ['about', 'contact', 'privacy', 'projects', 'services/design', 'services/execution']) {
      const legacy = await readFile(path.join(output, locale, route, 'index.html'), 'utf8');
      assert(legacy.includes(`href="${basePath}/${locale}/`));
    }
  }
});

test('exported links, images, scripts, styles and fonts resolve inside the repository path', async () => {
  const exported = await files(output);
  const urls = new Set();
  for (const filename of exported.filter(file => file.endsWith('.html'))) {
    const markup = await readFile(filename, 'utf8');
    assert(!markup.includes('/_next/image?'), filename);
    for (const tag of markup.matchAll(/<(?:a|link|script|img)\b[^>]*>/g)) {
      if (tag[0].includes('rel="preconnect"')) continue;
      for (const match of tag[0].matchAll(/\b(?:href|src)="([^"]+)"/g)) urls.add(match[1]);
    }
  }
  for (const filename of exported.filter(file => file.endsWith('.css'))) {
    const css = await readFile(filename, 'utf8');
    for (const match of css.matchAll(/url\(["']?([^\s"')]+)["']?\)/g)) {
      const resource = match[1];
      if (resource.startsWith('/')) urls.add(resource);
      else if (!/^(?:data:|https?:)/.test(resource)) await access(path.resolve(path.dirname(filename), resource));
    }
  }
  assert([...urls].some(url => url.includes('/_next/static/')));
  assert([...urls].some(url => url.includes('/images/')));
  await Promise.all([...urls].map(verifyLocalUrl));
});
