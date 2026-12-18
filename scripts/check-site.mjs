import { readdir, readFile, lstat } from 'node:fs/promises';
import { join, sep } from 'node:path';
import assert from 'node:assert/strict';

const files = (await readdir('dist', { recursive: true })).map((path) =>
  path.split(sep).join('/'),
);
const verification = 'google0734d843bbbcbe0e.html';
assert.equal(
  await readFile(join('dist', verification), 'utf8'),
  'google-site-verification: ' + verification,
);
const html = files.filter(
  (path) => path.endsWith('.html') && path !== verification,
);
const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
const index = await readFile('dist/sitemap-index.xml', 'utf8');
const robots = await readFile('dist/robots.txt', 'utf8');
const origin = 'https://xiaostuartlin.com';
assert(index.includes('<loc>' + origin + '/sitemap-0.xml</loc>'));
assert(robots.includes('Sitemap: ' + origin + '/sitemap-index.xml'));
const urls = new Set(
  Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]),
);
const titles = new Set();
const descriptions = new Set();

for (const route of [
  '',
  'about/',
  'contact/',
  'cv/',
  'projects/',
  'publications/',
  'research/',
]) {
  assert(html.includes(route + 'index.html'), 'Missing page /' + route);
}
assert(html.includes('404.html'), 'Missing GitHub Pages error document');
for (const file of files) {
  const info = await lstat(join('dist', file));
  assert(!info.isSymbolicLink(), 'Unexpected symlink: ' + file);
  assert(
    !/(?:^|\/)(?:\.|(?:references?|private|tmp)(?:\/|$))|site-content|homepage-style-reference/i.test(
      file,
    ) &&
      (info.isDirectory() ||
        /^(?:robots\.txt|sitemap-(?:index|\d+)\.xml|licenses\/[^/]+\.txt|.+\.(?:html|css|js|woff2?|svg|webp|jpe?g|png|avif))$/i.test(
          file,
        )),
    'Review before publishing: ' + file,
  );
}
for (const path of html) {
  const page = await readFile(join('dist', path), 'utf8');
  const canonical = page.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const title = page.match(/<title>(.+?)<\/title>/)?.[1];
  const description = page.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  if (path === '404.html') {
    assert(!canonical && page.includes('name="robots" content="noindex"'));
  } else {
    assert.equal(canonical, origin + '/' + path.replace(/index\.html$/, ''));
    assert(urls.delete(canonical), path + ' missing canonical in sitemap');
    assert(page.includes('property="og:url" content="' + canonical + '"'));
    assert(!page.includes('noindex'), path + ' blocks indexing');
  }
  const image = page.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert(
    image?.startsWith(origin + '/') &&
      files.includes(image.slice(origin.length + 1)),
    path + ' missing social image',
  );
  assert(page.includes('name="twitter:image" content="' + image + '"'));
  assert(title && !titles.has(title), path + ' missing or duplicate title');
  assert(
    description && !descriptions.has(description),
    path + ' missing or duplicate description',
  );
  titles.add(title);
  descriptions.add(description);
  assert.equal(
    page.match(/<h1\b/g)?.length,
    1,
    path + ' needs one main heading',
  );
  const schema = JSON.parse(
    page.match(
      /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s,
    )?.[1] ?? 'null',
  );
  const person = schema?.['@graph']?.find(
    (entry) => entry['@type'] === 'Person',
  );
  assert.equal(person?.name, 'Stuart Lin');
  assert.equal(person.url, origin + '/');
  assert.equal(person['@id'], origin + '/#stuart-lin');
  assert.equal(person.alternateName, 'Xiao Lin');
  assert.equal(person.affiliation.name, 'Emory University');
  assert.deepEqual(person.sameAs.map((url) => new URL(url).hostname).sort(), [
    'github.com',
    'scholar.google.com',
    'www.linkedin.com',
  ]);
  const links = Array.from(
    page.matchAll(/(?:href|src)="(\/[^"]*)"/g),
    (m) => m[1],
  );
  for (const [, sources] of page.matchAll(/srcset="([^"]+)"/g)) {
    for (const source of sources.split(','))
      links.push(source.trim().split(/\s+/)[0]);
  }
  for (const link of links) {
    const file = new URL(link, canonical ?? origin).pathname;
    const target = join('dist', file, file.endsWith('/') ? 'index.html' : '');
    assert((await lstat(target)).isFile(), path + ' has broken link ' + link);
  }
  for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) {
    assert(page.includes('id="' + id + '"'), path + ' missing fragment ' + id);
  }
}
assert.equal(urls.size, 0, 'Unexpected sitemap entries: ' + [...urls]);
console.log(
  'Verified ' +
    html.length +
    ' pages, internal links, metadata, sitemap and document exclusions.',
);
