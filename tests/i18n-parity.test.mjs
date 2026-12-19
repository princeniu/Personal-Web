import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { portfolioProjects as enProjects } from '../app/data/project-content.js';
import { portfolioProjects as zhProjects } from '../app/data/content/zh/index.js';

test('zh project catalog mirrors en catalog in slugs and order', () => {
  assert.deepEqual(
    zhProjects.map(project => project.slug),
    enProjects.map(project => project.slug)
  );
});

test('each zh project mirrors the en section structure', () => {
  const zhBySlug = new Map(zhProjects.map(project => [project.slug, project]));

  for (const enProject of enProjects) {
    const zhProject = zhBySlug.get(enProject.slug);
    assert.ok(zhProject, `missing zh translation for ${enProject.slug}`);

    assert.ok(zhProject.title.length > 0, `${enProject.slug}: empty zh title`);
    assert.ok(
      zhProject.description.length > 0,
      `${enProject.slug}: empty zh description`
    );
    assert.equal(
      zhProject.sections.length,
      enProject.sections.length,
      `${enProject.slug}: zh has ${zhProject.sections.length} sections, en has ${enProject.sections.length}`
    );
    assert.deepEqual(
      zhProject.sections.map(section => section.type),
      enProject.sections.map(section => section.type),
      `${enProject.slug}: zh section types drifted from en`
    );
    assert.equal(
      (zhProject.summary?.quickFacts ?? []).length,
      (enProject.summary?.quickFacts ?? []).length,
      `${enProject.slug}: zh quickFacts count drifted from en`
    );
  }
});

test('every referenced image key resolves in imageAssets', () => {
  const source = readFileSync('app/data/projects.js', 'utf8');
  const start = source.indexOf('const imageAssets = {');
  assert.ok(start !== -1, 'imageAssets object not found in app/data/projects.js');
  const block = source.slice(start, source.indexOf('\n};', start));
  const definedKeys = new Set(
    [...block.matchAll(/^ {2}(\w+): \{/gm)].map(match => match[1])
  );
  assert.ok(definedKeys.size > 0, 'no imageAssets keys parsed');

  const referencedKeys = new Set();
  for (const project of [...enProjects, ...zhProjects]) {
    for (const section of project.sections) {
      if (typeof section.image === 'string') referencedKeys.add(section.image);
      for (const image of section.images ?? []) {
        if (typeof image === 'string') referencedKeys.add(image);
      }
    }
  }
  assert.ok(referencedKeys.size > 0, 'no image keys referenced by content');

  const missing = [...referencedKeys].filter(key => !definedKeys.has(key));
  assert.deepEqual(
    missing,
    [],
    `content references image keys missing from imageAssets: ${missing.join(', ')}`
  );
});

const anchors = project =>
  project.sections.map((section, index) => section.anchor ?? index + 1);

test('reordering preserves each numbered chapter and its translation', () => {
  for (const [index, en] of enProjects.entries()) {
    const zh = zhProjects[index];
    const ids = anchors(en);
    assert.deepEqual(anchors(zh), ids, en.slug);
    assert.deepEqual(
      [...ids].sort((a, b) => a - b),
      ids.map((_, i) => i + 1),
      en.slug
    );
    assert.equal(zh.url, en.url, en.slug);
    const measures = project => project.sections.flatMap(section =>
      (section.metrics ?? []).map(metric => metric.value.match(/[\d.%:/+–]+/g))
    );
    assert.deepEqual(measures(zh), measures(en), en.slug);
    for (const [i, section] of en.sections.entries()) {
      assert.equal(
        Boolean(zh.sections[i].detail),
        Boolean(section.detail),
        `${en.slug}: chapter ${ids[i]} should expand the same way in both languages`
      );
      const sample = section.sample;
      const translation = zh.sections[i].sample;
      assert.equal(translation?.total, sample?.total, en.slug);
      assert.equal(translation?.count, sample?.count, en.slug);
      if (sample) {
        assert.ok(sample.label && translation.label, en.slug);
        assert.ok(Number.isInteger(sample.total) && sample.total > 0);
        assert.ok(Number.isInteger(sample.count) && sample.count >= 0);
        assert.ok(sample.count <= sample.total);
      }
    }
    const moments = project =>
      project.opening?.moments?.map(({ time, highlight }) => [time, highlight]);
    assert.deepEqual(moments(zh), moments(en), en.slug);
    for (const key of ['section', 'slide', 'shareSection', 'jump', 'focus']) {
      assert.deepEqual(zh.opening?.[key], en.opening?.[key], en.slug + ' ' + key);
    }
  }
});

test('both languages have usable opening images, captions and chapter links', () => {
  for (const project of [...enProjects, ...zhProjects]) {
    const { slug, sections, opening } = project;
    for (const section of sections.filter(section => section.images)) {
      assert.equal(section.imageAlts?.length, section.images.length, slug);
      assert.ok(section.imageAlts.every(alt => alt.trim()), slug);
    }
    if (!opening) continue;
    const find = n => sections[anchors(project).indexOf(n)];
    assert.ok(opening.context && opening.caption && opening.action, slug);
    const visual = find(opening.section);
    if (opening.slide != null) {
      assert.ok(visual.images[opening.slide] && visual.imageAlts[opening.slide], slug);
    } else {
      assert.ok(visual.image && visual.alt, slug);
    }
    assert.ok(find(opening.jump ?? opening.section).heading, slug);
    if (opening.shareSection) {
      const share = find(opening.shareSection);
      assert.ok(share.image && share.alt, slug);
    }
  }
});
