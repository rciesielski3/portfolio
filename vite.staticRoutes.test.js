// @vitest-environment node
import { existsSync } from 'node:fs';
import { copyFile, mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { staticRoutes } from './vite.staticRoutes.js';

const SITE_URL = 'https://rciesielski.dev';

const read = (path) => readFile(path, 'utf8');
const sitemapPaths = async () =>
  [...(await read('public/sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
const content = (html, attribute, name) =>
  html.match(new RegExp(`<meta\\s+${attribute}="${name}"\\s+content="([^"]*)"`))?.[1];
const title = (html) => html.match(/<title>([^<]*)<\/title>/)[1];

let outDir;

beforeAll(async () => {
  outDir = await mkdtemp(join(tmpdir(), 'static-routes-'));
  await copyFile('index.html', join(outDir, 'index.html'));

  const plugin = staticRoutes();
  plugin.configResolved({ root: process.cwd(), build: { outDir } });
  await plugin.closeBundle();
});

afterAll(() => rm(outDir, { recursive: true, force: true }));

test('every sitemap URL has a file GitHub Pages can answer with 200', async () => {
  const missing = (await sitemapPaths()).filter((path) => {
    if (path === '/') return false;
    return path.endsWith('/')
      ? !existsSync(join('public', path, 'index.html'))
      : !existsSync(join(outDir, `${path}.html`));
  });

  expect(missing).toEqual([]);
});

test('each generated page describes itself', async () => {
  const shell = await read('index.html');
  const paths = (await sitemapPaths()).filter((path) => path !== '/' && !path.endsWith('/'));
  const titles = new Set([title(shell)]);
  const descriptions = new Set([content(shell, 'name', 'description')]);

  for (const path of paths) {
    const html = await read(join(outDir, `${path}.html`));
    const url = `${SITE_URL}${path}`;
    const description = content(html, 'name', 'description');

    expect(html).toContain(`rel="canonical" href="${url}"`);
    expect(content(html, 'property', 'og:url')).toBe(url);
    expect(content(html, 'property', 'og:title')).toBe(title(html));
    expect(content(html, 'name', 'twitter:title')).toBe(title(html));
    expect(content(html, 'property', 'og:description')).toBe(description);
    expect(content(html, 'name', 'twitter:description')).toBe(description);
    titles.add(title(html));
    descriptions.add(description);
  }

  expect(titles.size).toBe(paths.length + 1);
  expect(descriptions.size).toBe(paths.length + 1);
});

test('does not advertise language URLs the app does not serve', async () => {
  for (const file of ['index.html', 'public/sitemap.xml']) {
    const source = await read(file);
    expect(source).not.toMatch(/hreflang|\?lang=/);
  }
});
