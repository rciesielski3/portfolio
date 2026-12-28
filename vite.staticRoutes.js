import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const SITE_URL = 'https://rciesielski.dev/';

// Titles and descriptions match the useSEO calls of the corresponding pages.
const ROUTES = {
  experience: {
    title: 'Quality Engineering Experience | Rafal Ciesielski',
    description:
      'Resume and career timeline: 10+ years in quality engineering, test automation, mobile testing, and product delivery across fintech, e-commerce, and IoT domains.',
  },
  skills: {
    title: 'Quality Engineering Skills & Capabilities | Rafal Ciesielski',
    description:
      'Expertise in test automation (Playwright, WebdriverIO), API testing, mobile testing, CI/CD quality gates, and QA operations. Risk-based testing approach.',
  },
  courses: {
    title: 'QA Certifications & Training | Rafal Ciesielski',
    description:
      'Professional certifications in test automation, AI in testing, accessibility (WCAG), performance testing, web development, and networking foundations.',
  },
  github: {
    title: 'GitHub Projects - QA Automation & Development | Rafal Ciesielski',
    description:
      'Open source projects and experiments in test automation, frontend development, and QA tooling. React, Next.js, TypeScript, and testing frameworks.',
  },
  contact: {
    title: 'Contact Rafal Ciesielski - Quality Engineering Consultation',
    description:
      'Get in touch for quality engineering consultation, test automation strategy, or project collaboration. Quality focus, practical solutions.',
  },
};

const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Fails the build when index.html no longer has the tag, instead of shipping the home page's value.
const replaceTag = (html, pattern, value) => {
  if (!pattern.test(html)) {
    throw new Error(`static-routes: index.html has no match for ${pattern}`);
  }

  return html.replace(pattern, (_, start, end) => `${start}${value}${end}`);
};

const metaPattern = (attribute, name) => new RegExp(`(<meta\\s+${attribute}="${name}"\\s+content=")[^"]*(")`);

const renderRoute = (shell, route, { title, description }) => {
  const url = `${SITE_URL}${route}`;

  return [
    [/(<title>)[^<]*(<\/title>)/, title],
    [/(rel="canonical"\s+href=")[^"]*(")/, url],
    [metaPattern('name', 'description'), description],
    [metaPattern('property', 'og:url'), url],
    [metaPattern('property', 'og:title'), title],
    [metaPattern('property', 'og:description'), description],
    [metaPattern('name', 'twitter:title'), title],
    [metaPattern('name', 'twitter:description'), description],
  ].reduce((html, [pattern, value]) => replaceTag(html, pattern, escapeHtml(value)), shell);
};

// GitHub Pages has no SPA fallback: a route without a file is answered with 404.html and status 404.
// It serves `<route>.html` at `/<route>` with status 200, so emit a copy of the app shell per route.
export const staticRoutes = (routes = ROUTES) => {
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
        Object.entries(routes).map(([route, meta]) =>
          writeFile(resolve(outDir, `${route}.html`), renderRoute(shell, route, meta)),
        ),
      );
    },
  };
};
