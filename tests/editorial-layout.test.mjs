import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { filterEditorialPosts } from '../lib/editorial-filter.mjs';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('blog and research detail routes share stable heading ids and a table of contents', async () => {
  const [blog, research, toc, slug] = await Promise.all([
    read('app/blog/[slug]/page.tsx'),
    read('app/research/[slug]/page.tsx'),
    read('components/editorial/ArticleToc.tsx'),
    read('components/editorial/headingId.ts'),
  ]);

  for (const route of [blog, research]) {
    assert.match(route, /<ArticleToc items=\{tocItems\}/);
    assert.match(route, /id=\{headingId\(/);
    assert.match(route, /id="article-top"/);
  }
  assert.match(toc, /aria-label="On this page"/);
  assert.match(toc, /headingId\(item\.label\)/);
  assert.match(slug, /\.normalize\('NFKD'\)/);
  assert.match(slug, /replace\(\/\[\^a-z0-9\]\+\/g, '-'\)/);
});

test('detail routes include truthful metadata, bylines, sources, contextual links, and lower CTAs', async () => {
  const [blog, research] = await Promise.all([
    read('app/blog/[slug]/page.tsx'),
    read('app/research/[slug]/page.tsx'),
  ]);

  for (const route of [blog, research]) {
    assert.match(route, /alternates: \{ canonical:/);
    assert.match(route, /openGraph:/);
    assert.match(route, /application\/ld\+json/);
    assert.match(route, /Editorial Team/);
    assert.match(route, /<time dateTime=/);
    assert.match(route, /className=\{styles\.finalCta\}/);
    assert.match(route, /href="\/contact-us"/);
  }

  assert.match(blog, /href=\{post\.internalService\}/);
  assert.match(blog, /href=\{post\.internalSibling\}/);
  assert.match(blog, /href=\{post\.source\.url\}/);
  assert.match(blog, /FAQPage/);
  assert.match(research, /href=\{service\.href\}/);
  assert.match(research, /href=\{source\.url\}/);
  assert.match(research, /related\[0\]\.slug/);
});

test('editorial CSS provides a three-column desk and safe responsive stacking', async () => {
  const css = await read('app/blog/editorial.module.css');

  assert.match(css, /grid-template-columns: minmax\(150px, 210px\) minmax\(0, 720px\) minmax\(210px, 280px\)/);
  assert.match(css, /position: sticky/);
  assert.match(css, /@media \(max-width: 720px\)/);
  assert.match(css, /\.articleShell,\s*\n\s*\.sidebar \{\s*\n\s*display: block/);
  assert.match(css, /min-width: 0/);
  assert.match(css, /@supports \(animation-timeline: scroll\(\)\)/);
  assert.doesNotMatch(css, /gradient\(/i);
  assert.doesNotMatch(css, /border-radius/);
});

test('blog and research indexes share filterable, paginated grids with URL state', async () => {
  const [blog, research, index] = await Promise.all([
    read('app/blog/page.tsx'),
    read('app/research/page.tsx'),
    read('components/editorial/FilteredEditorialIndex.tsx'),
  ]);

  assert.match(blog, /FilteredEditorialIndex/);
  assert.match(research, /FilteredEditorialIndex/);
  assert.match(blog, /new Set\(blogPosts\.map\(\(post\) => post\.category\)\)\]\.sort\(\(a, b\) => a\.localeCompare\(b\)\)/);
  assert.match(research, /new Set\(researchPosts\.map\(\(post\) => post\.cluster\)\)\]\.sort\(\(a, b\) => a\.localeCompare\(b\)\)/);
  assert.match(index, /<button[\s\S]*?All <span>\{posts\.length\}<\/span>/);
  assert.match(index, /onClick=\{\(\) => updateUrl\(null, 1\)\}/);
  assert.match(index, /aria-pressed=\{activeCategory === null\}/);
  assert.match(index, /filterEditorialPosts\(posts, activeCategory\)/);
  assert.match(index, /aria-label=\{`Browse \$\{pluralKind\} by category`\}/);
  assert.match(index, /window\.history\.pushState/);
  assert.match(index, /window\.addEventListener\('popstate', syncStateFromUrl\)/);
  assert.match(index, /const PAGE_SIZE = 12/);
  assert.match(index, /Page \{safePage\} of \{totalPages\}/);
  assert.match(index, /updateUrl\(category, 1\)/);
  assert.match(index, /updateUrl\(activeCategory, safePage \+ 1\)/);
  assert.match(index, /href=\{`\/\$\{kind === 'article' \? 'blog' : 'research'\}\/\$\{post\.slug\}`\}/);
  assert.match(index, /No \{pluralKind\} found/);
  assert.match(index, /Show all \{pluralKind\}/);

  for (const route of [blog, research]) {
    assert.match(route, /publishedAt: post\.publishedAt/);
    assert.match(route, /thumbnail: post\.thumbnail/);
    assert.match(route, /className=\{`\$\{styles\.heroImage\}/);
    assert.match(route, /srcSet="\/images\/mortgage\/editorial\//);
    assert.match(route, /loading="eager" fetchPriority="high"/);
  }

  assert.match(blog, /services-workflow\.jpg/);
  assert.match(research, /crm-pipeline-support\.jpg/);
});

test('editorial filters return all posts, matching category results, and an empty result set', () => {
  const posts = [
    { slug: 'first', category: 'Loan operations' },
    { slug: 'second', category: 'Closing' },
    { slug: 'third', category: 'Loan operations' },
  ];
  assert.deepEqual(filterEditorialPosts(posts, null), posts);
  assert.deepEqual(filterEditorialPosts(posts, 'Closing'), [posts[1]]);
  assert.deepEqual(filterEditorialPosts(posts, 'Unpublished topic'), []);
});
