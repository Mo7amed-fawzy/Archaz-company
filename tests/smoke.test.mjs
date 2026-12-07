import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { projects, divisions } from '../src/lib/content.ts';
import { navigationSections } from '../src/lib/sections.ts';

const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
const locales = ['ar', 'en'];

async function page(path) {
  const response = await fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200, path);
  return response.text();
}

test('every curated project has unique identity and available local imagery', async () => {
  assert.equal(new Set(projects.map(project => project.slug)).size, projects.length);
  assert(projects.some(project => project.division === 'design'));
  assert(projects.some(project => project.division === 'execution'));
  const images = new Set([...projects.flatMap(project => project.images), ...Object.values(divisions).map(division => division.image)]);
  for (const image of images) {
    assert(image.startsWith('/images/'));
    await access(fileURLToPath(new URL(`../public${image}`, import.meta.url)));
  }
});

test('the root opens the Arabic site', async () => {
  const response = await fetch(baseUrl, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 307);
  assert.equal(new URL(response.headers.get('location'), baseUrl).pathname, '/ar');
});

test('both languages contain every section, service and project on one page', async () => {
  for (const locale of locales) {
    const other = locale === 'ar' ? 'en' : 'ar';
    const markup = await page(`/${locale}`);
    assert(markup.includes(`lang="${locale}"`), `${locale}: language`);
    assert(markup.includes(`dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`), `${locale}: direction`);
    assert(markup.includes(`href="/${other}#home"`), `${locale}: language switch`);
    assert.equal([...markup.matchAll(/<h1[\s>]/g)].length, 1);
    assert.match(markup, /<meta name="viewport" content="width=device-width, initial-scale=1"/);
    const ids = [...markup.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${locale}: unique section and heading IDs`);
    for (const section of navigationSections) {
      assert(ids.includes(section.id), `${locale}: ${section.id}`);
      assert(markup.includes(`href="/${locale}#${section.id}"`));
    }
    for (const division of Object.values(divisions)) {
      for (const service of division.services) assert(markup.includes(service.title[locale].replaceAll('&', '&amp;')), `${locale}: ${service.title[locale]}`);
    }
    for (const project of projects) {
      assert(ids.includes(`project-${project.slug}`));
      assert(markup.includes(project.title[locale]));
      assert(markup.includes(`href="/${locale}?project=${project.slug}#work"`));
    }
    for (const anchor of markup.matchAll(new RegExp(`href="/${locale}#([^"]+)"`, 'g'))) assert(ids.includes(anchor[1]), anchor[1]);
    assert(markup.includes('class="contact-form"'));
    assert(markup.includes('id="privacy"'));
    assert(markup.includes('board.jpg'));
    assert(!new RegExp(`href="/${locale}/(?:about|contact|privacy|projects|services)`).test(markup));
  }
});

test('legacy project links redirect to the matching project on the single page', async () => {
  for (const locale of locales) {
    for (const project of projects) {
      const response = await fetch(`${baseUrl}/${locale}/projects/${project.slug}`, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
      assert.equal(response.status, 307);
      assert.equal(response.headers.get('location'), `/${locale}?project=${project.slug}#work`);
    }
  }
});

test('legacy section and division links preserve their intended destinations', async () => {
  const destinations = { about: '#studio', contact: '#contact', privacy: '#privacy', projects: '#work', 'services/design': '#design', 'services/execution': '#execution', 'projects?division=design': '?division=design#work', 'projects?division=execution': '?division=execution#work' };
  for (const locale of locales) {
    for (const [source, destination] of Object.entries(destinations)) {
      const response = await fetch(`${baseUrl}/${locale}/${source}`, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
      assert.equal(response.status, 307, source);
      assert.equal(response.headers.get('location'), `/${locale}${destination}`, source);
    }
  }
});

test('all project images and local fonts are served and image optimization works', async () => {
  const paths = [...new Set(projects.flatMap(project => project.images)), '/fonts/archivo-regular.ttf', '/fonts/archivo-bold.ttf', '/fonts/noto-arabic-regular.ttf', '/fonts/noto-arabic-bold.ttf', '/images/company/board.jpg'];
  for (const path of paths) {
    const response = await fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200, path);
    assert((await response.arrayBuffer()).byteLength > 100, path);
  }
  const source = encodeURIComponent(projects[0].images[0]);
  const response = await fetch(`${baseUrl}/_next/image?url=${source}&w=640&q=75`, { headers: { accept: 'image/avif,image/webp' }, signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^image\/(avif|webp)$/);
});

test('unavailable projects, services and languages return not found', async () => {
  for (const path of ['/ar/projects/does-not-exist', '/ar/services/does-not-exist', '/fr']) {
    const response = await fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 404, path);
  }
});

test('the animated home page delivers its client code, styles and concept image with readable server content', async () => {
  const resources = new Set();
  for (const locale of locales) {
    const markup = await page(`/${locale}`);
    assert(markup.includes('id="spatial-story-title"'));
    assert(markup.includes('MAHWxkjnDHo'));
    const main = markup.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert(main);
    assert(!main.includes('data-reveal="prepared"'));
    for (const match of markup.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^"]+)"/g)) {
      if (match[1].startsWith('/_next/static/') && /\.(?:js|css)(?:\?|$)/.test(match[1])) resources.add(match[1]);
    }
  }
  assert(resources.size > 0);
  for (const path of resources) {
    const response = await fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type'), /javascript|text\/css/);
    assert((await response.text()).length > 0, path);
  }
  const response = await fetch(`${baseUrl}/images/design/MAHWxkjnDHo.jpg`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^image\/jpeg/);
});

test('mobile navigation is a closed modal with its own destinations rather than expanded header content', async () => {
  for (const locale of locales) {
    const markup = await page(`/${locale}`);
    const dialogTag = markup.match(/<dialog\b[^>]*\bid="mobile-navigation"[^>]*>/)?.[0];
    assert(dialogTag);
    assert(!/\sopen(?:[\s=>])/.test(dialogTag));
    assert(markup.includes('aria-haspopup="dialog"'));
    const dialog = markup.match(/<dialog\b[^>]*\bid="mobile-navigation"[^>]*>([\s\S]*?)<\/dialog>/)?.[1];
    assert(dialog);
    for (const { id } of navigationSections) {
      assert(dialog.includes(`href="/${locale}#${id}"`), `${locale}: ${id}`);
    }
    assert(markup.includes('class="page-content"'));
  }
});
