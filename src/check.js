import { readFile, access } from 'node:fs/promises';
import { articles } from './articles.js';
import assert from 'node:assert/strict';
const site = (process.env.SITE_URL || '').replace(/\/$/, '');
const base = site ? new URL(site).pathname.replace(/\/$/, '') : '';
const paths = ['/', '/blog/', ...articles.map(a=>'/blog/'+a.slug+'/')];
for (const path of paths) {
 const html = await readFile('dist'+path+'index.html','utf8');
 assert.equal((html.match(/<h1>/g)||[]).length,1,path+' needs one H1');
 assert.match(html,/<meta name="description" content="[^"]+"/);
 assert.match(html,/<title>.+<\/title>/);
 for (const match of html.matchAll(/(?:href|src)="(\/[^"#]*)/g)) {
  const raw = match[1];
  const target = base && raw.startsWith(base + '/') ? raw.slice(base.length) : raw;
  await access('dist'+target+(target.endsWith('/')?'index.html':''));
 }
 if (path.startsWith('/blog/') && path !== '/blog/') assert.match(html,/"@type":"Article"/);
}
assert.equal(new Set(articles.map(a=>a.slug)).size,6);
console.log('All 8 pages, local links and article metadata verified.');
