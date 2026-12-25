import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const SITE_URL = 'https://rciesielski.dev/';

// GitHub Pages has no SPA fallback: a route without a file is answered with 404.html and status 404.
// It serves `<route>.html` at `/<route>` with status 200, so emit a copy of the app shell per route.
export const staticRoutes = (routes) => {
  let outDir;

  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const shell = await readFile(resolve(outDir, 'index.html'), 'utf8');

      await Promise.all(
        routes.map((route) =>
          writeFile(
            resolve(outDir, `${route}.html`),
            shell
              .replace(`rel="canonical" href="${SITE_URL}"`, `rel="canonical" href="${SITE_URL}${route}"`)
              .replace(`property="og:url" content="${SITE_URL}"`, `property="og:url" content="${SITE_URL}${route}"`),
          ),
        ),
      );
    },
  };
};
