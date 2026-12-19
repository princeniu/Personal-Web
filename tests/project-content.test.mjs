import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  featuredProjectSlugs,
  getProjectPath,
  legacyProjectSlugRedirects,
  portfolioProjects,
  resolveProjectSlug,
} from '../app/data/project-content.js';

test('portfolio projects have unique slugs and required fields', () => {
  const slugs = new Set();

  for (const project of portfolioProjects) {
    assert.equal(typeof project.slug, 'string');
    assert.ok(project.slug.length > 0);
    assert.equal(slugs.has(project.slug), false, `duplicate slug: ${project.slug}`);
    slugs.add(project.slug);

    assert.equal(typeof project.title, 'string');
    assert.ok(project.title.length > 0);
    assert.equal(typeof project.description, 'string');
    assert.ok(project.description.length > 0);
    assert.ok(Array.isArray(project.roles));
    if (!project.indexLayout) {
      assert.ok(project.roles.length > 0, `${project.slug}: case studies need role labels`);
    } else {
      assert.equal(project.slug, 'all-work', 'only the portfolio index omits case-study roles');
    }
    assert.ok(project.summary);
    assert.equal(typeof project.summary.title, 'string');
    assert.equal(typeof project.summary.description, 'string');
    assert.equal(typeof project.summary.modelType, 'string');
    assert.ok(Array.isArray(project.sections));
    assert.ok(project.sections.length > 0);
  }
});

test('featured project slugs point at real projects in display order', () => {
  const availableSlugs = new Set(portfolioProjects.map(project => project.slug));

  assert.deepEqual(featuredProjectSlugs, [
    'helmline',
    'trekassist',
    'porsche-digital-interface',
    'shengjian',
    'etongue-sensory-platform',
  ]);

  for (const slug of featuredProjectSlugs) {
    assert.ok(availableSlugs.has(slug), `missing featured project: ${slug}`);
    const project = portfolioProjects.find(item => item.slug === slug);
    assert.ok(project.opening && project.summary.ctaLabel, slug);
    assert.equal(project.summary.modelType, slug === 'helmline' ? 'phone' : 'laptop');
  }
});

test('project paths use stable portfolio URLs', () => {
  assert.equal(
    getProjectPath('porsche-digital-interface'),
    '/projects/porsche-digital-interface'
  );
  assert.equal(getProjectPath('posture-checker'), '/projects/posture-checker');
  assert.equal(getProjectPath('all-work'), '/projects/all-work');
});

test('current project slugs are first-class routes, with legacy redirects', () => {
  assert.equal(resolveProjectSlug('all-work'), 'all-work');
  assert.equal(resolveProjectSlug('helmline'), 'helmline');
  assert.equal(resolveProjectSlug('more-work'), 'all-work');
  assert.equal(resolveProjectSlug('hermes-ios-companion'), 'helmline');
  assert.deepEqual(legacyProjectSlugRedirects, {
    'more-work': 'all-work',
    'hermes-ios-companion': 'helmline',
  });
});

test('repository metadata points to the active GitHub repo', () => {
  const packageJson = JSON.parse(readFileSync('package.json', 'utf8'));
  const configJson = JSON.parse(readFileSync('app/config.json', 'utf8'));

  assert.equal(packageJson.repository, 'https://github.com/princeniu/Personal-Web.git');
  assert.equal(configJson.repo, 'https://github.com/princeniu/Personal-Web');
});

test('sitemap only publishes intended public project routes', () => {
  // Regenerate so the assertions exercise the generator, not a stale artifact
  execSync('node ./scripts/generate-sitemap.cjs', { stdio: 'pipe' });
  const sitemap = readFileSync('public/sitemap.xml', 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.equal(new Set(urls).size, urls.length, 'duplicate sitemap URLs');
  for (const { slug } of portfolioProjects) {
    for (const prefix of ['', '/zh']) {
      assert.ok(urls.includes(`https://princeniu.com${prefix}/projects/${slug}`));
    }
  }

  assert.match(sitemap, /https:\/\/princeniu\.com\/projects\/all-work/);
  assert.match(sitemap, /https:\/\/princeniu\.com\/zh\/projects\/all-work/);
  assert.match(sitemap, /https:\/\/princeniu\.com\/zh\/contact/);
  assert.match(sitemap, /https:\/\/princeniu\.com\/zh\/uses/);
  assert.doesNotMatch(sitemap, /https:\/\/princeniu\.com\/projects\/more-work/);
  assert.doesNotMatch(sitemap, /https:\/\/princeniu\.com\/zh\/projects\/more-work/);
  assert.doesNotMatch(sitemap, /https:\/\/princeniu\.com\/projects\/hermes-ios-companion/);
  assert.doesNotMatch(
    sitemap,
    /https:\/\/princeniu\.com\/zh\/projects\/hermes-ios-companion/
  );

  for (const slug of [
    'helmline',
    'porsche-digital-interface',
    'posture-checker',
    'trekassist',
    'sayit',
    'etongue-sensory-platform',
    'little-lemon',
  ]) {
    assert.match(sitemap, new RegExp(`https://princeniu\\.com/projects/${slug}`));
    assert.match(sitemap, new RegExp(`https://princeniu\\.com/zh/projects/${slug}`));
  }
});
