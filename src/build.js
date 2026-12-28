import { mkdir, rm, cp, writeFile, readdir } from 'node:fs/promises';
import { articles } from './articles.js';

const site = (process.env.SITE_URL || '').replace(/\/$/, '');
if (site && !/^https?:\/\/[^/]+/.test(site)) throw new Error('SITE_URL must be an absolute HTTP(S) URL');
const base = site ? new URL(site).pathname.replace(/\/$/, '') : '';
const href = p => base + p;
const cover = (await readdir('public')).find(name => /^hero-cover\.(png|jpe?g|webp|avif)$/i.test(name));
const bot = 'https://t.me/uzb_alifbo_bot';
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plane = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m21 3-7.4 18-4.1-7.1L3 10.4 21 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m9.5 13.9 6.2-6.1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
const arrow = '<span aria-hidden="true">↗</span>';
const brand = `<a class="brand" href="${href('/')}"><img src="${href('/mark.svg')}" width="38" height="38" alt=""><span>Uzb Alifbo <b>Bot</b></span></a>`;
const cta = (label, cls='button primary') => `<a class="${cls}" href="${bot}">${label} <span aria-hidden="true">→</span></a>`;
const header = `<header class="site-header"><div class="wrap nav-row">${brand}
<nav class="main-nav" aria-label="Main navigation"><a href="${href('/#features')}">Features</a><a href="${href('/#how-it-works')}">How it works</a><a href="${href('/blog/')}">Blog</a><a href="${href('/#about')}">About</a></nav>
<a class="nav-cta" href="${bot}">${plane}<span>Open Telegram Bot</span></a>
<details class="mobile-menu"><summary aria-label="Open navigation">Menu <span>⌄</span></summary><nav aria-label="Mobile navigation"><a href="${href('/#features')}">Features</a><a href="${href('/#how-it-works')}">How it works</a><a href="${href('/blog/')}">Blog</a><a href="${href('/#about')}">About</a><a href="${bot}">Open Telegram Bot →</a></nav></details>
</div></header>`;
const footer = `<footer class="footer"><div class="wrap footer-row">${brand}<span>Uzbek text tools · Uzb Alifbo Bot</span><a href="${href('/blog/')}">Knowledge base ↗</a></div></footer>`;
function shell({title, description, path, body, lang='en', schema}) {
 const url = site ? site + path : '';
 const json = schema ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>` : '';
 return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
${url ? `<link rel="canonical" href="${escape(url)}"><meta property="og:url" content="${escape(url)}">` : ''}
<meta property="og:type" content="${schema?.['@type'] === 'Article' ? 'article' : 'website'}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}">
<link rel="icon" href="${href('/mark.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${href('/style.css')}"><script src="${href('/navigation.js')}" defer></script>${json}</head><body><a class="skip" href="#main">Skip to content</a>${header}<main id="main">${body}</main>${footer}</body></html>`;
}
const articleLink = a => '/blog/' + a.slug + '/';
const articleList = (list) => list.map((a,i) => `<a class="article-row" href="${href(articleLink(a))}"><span class="row-number">0${i+1}</span><div><span class="article-meta">${a.category} · ${a.time}</span><h3>${escape(a.title)}</h3><p>${escape(a.description)}</p></div><span class="row-arrow" aria-hidden="true">↗</span></a>`).join('');
const home = shell({
 title: 'Uzb Alifbo Bot — Uzbek Alphabet Converter',
 description: 'Convert Uzbek text between Latin, Cyrillic and the New Uzbek Alphabet in Telegram. O‘zbek lotin kirill tarjimon va alifbo konvertori.',
 path: '/', schema: {'@context':'https://schema.org','@type':'WebApplication',name:'Uzb Alifbo Bot',applicationCategory:'UtilitiesApplication',operatingSystem:'Telegram',url:bot},
 body: `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy">
 <div class="eyebrow"><span class="eyebrow-line"></span> UZBEK ALPHABET CONVERTER</div>
 <h1>Uzbek text. Every script.<br><span>One simple bot.</span></h1>
 <p class="hero-description">Convert Uzbek text between Latin, Cyrillic and the New Uzbek Alphabet in seconds. Simple, fast and accessible through Telegram.</p>
 <div class="hero-actions">${cta('Try the bot')}<a class="text-link" href="#features">Explore features <span aria-hidden="true">↓</span></a></div>
 </div><figure class="hero-art ${cover ? 'uploaded-cover' : ''}">${cover ? `<img src="${href('/' + cover)}" alt="Uzb Alifbo Bot cover">` : `<div class="preview-art" role="img" aria-label="Latin Salom, O‘zbekiston! converts to Cyrillic Салом, Ўзбекистон!">
 <div class="preview-side"><span>01 / LATIN</span><strong>Salom,<br>O‘zbekiston!</strong></div>
 <div class="preview-glyph" aria-hidden="true">O<span>Ў</span></div>
 <div class="preview-side preview-result"><span>02 / CYRILLIC</span><strong lang="uz-Cyrl">Салом,<br>Ўзбекистон!</strong></div>
 </div>`}<figcaption><span>UZ / SCRIPT STUDY</span><span>${cover ? 'Uzb Alifbo Bot cover' : 'Latin → Cyrillic'}</span></figcaption></figure></div></section>
 <section id="features" class="features section"><div class="wrap"><div class="section-head"><div class="kicker">01 / CONVERSION</div><h2>One language. Multiple scripts.</h2><p>Choose the writing system you need. The bot keeps your words in Uzbek.</p></div>
 <div class="specimens">
 <div class="specimen"><div class="specimen-label"><span>LATIN</span><span>01</span></div><p>Salom, O‘zbekiston!</p><div class="specimen-result"><span class="down">↓</span><span>CYRILLIC</span></div><p lang="uz-Cyrl">Салом, Ўзбекистон!</p></div>
 <div class="specimen"><div class="specimen-label"><span>CYRILLIC</span><span>02</span></div><p lang="uz-Cyrl">Хайрли тонг!</p><div class="specimen-result"><span class="down">↓</span><span>LATIN</span></div><p>Xayrli tong!</p></div>
 <div class="specimen"><div class="specimen-label"><span>LATIN</span><span>03</span></div><p>O‘zbek shahar</p><div class="specimen-result"><span class="down">↓</span><span>NEW ALPHABET</span></div><p>Özbek şahar</p></div>
 </div><p class="note">The New Uzbek Alphabet is an alternative Latin spelling system. Check your publication’s preferred spelling before sharing.</p></div></section>
 <section id="how-it-works" class="section steps"><div class="wrap"><div class="section-head"><div class="kicker">02 / THE PROCESS</div><h2>How it works.</h2></div>
 <div class="step-grid"><div><span class="step-number">01</span><h3>Open Telegram</h3><p>Visit <a href="${bot}">@uzb_alifbo_bot</a> and start the conversation.</p></div>
 <div><span class="step-number">02</span><h3>Send your text</h3><p>Type or paste the Uzbek text you want to convert.</p></div>
 <div><span class="step-number">03</span><h3>Get your result</h3><p>Receive the new alphabet version, then use the reply buttons for Latin or Cyrillic.</p></div></div></div></section>
 <section id="about" class="about section"><div class="wrap about-grid"><div><div class="kicker">03 / ABOUT</div><h2>Made for everyday text.</h2></div><div class="about-copy"><p>Uzb Alifbo Bot helps students, teachers and content creators move between Uzbek scripts in a familiar Telegram conversation.</p><p>Convert a message quickly, prepare a lesson or check a draft. There’s no separate app to install if you already use Telegram.</p></div></div></section>
 <section class="section knowledge"><div class="wrap"><div class="section-head"><div class="kicker">04 / KNOWLEDGE</div><h2>Guides &amp; notes.</h2><p>Practical reading on Uzbek scripts, in Uzbek.</p></div><div class="article-list" lang="uz">${articleList(articles.slice(0,3))}</div><a class="text-link more" href="${href('/blog/')}">All six guides <span>→</span></a><p class="note" lang="uz-Cyrl">Ўзбек ёзуви бўйича қўлланмалар · Лотиндан кириллга ва кириллдан лотинга ўтказиш.</p></div></section>
 <section class="closing"><div class="wrap closing-row"><div><div class="kicker">UZB ALIFBO BOT</div><h2>Your text. The script you need.</h2><p>Make Uzbek text conversion simpler with Uzb Alifbo Bot.</p></div>${cta('Open Telegram Bot')}</div></section>`
});
const blog = shell({title:'O‘zbek alifbosi bo‘yicha qo‘llanmalar — Uzb Alifbo Bot',description:'Lotin va kirill yozuvi, yangi o‘zbek alifbosi hamda Telegram orqali matn o‘tkazish bo‘yicha amaliy qo‘llanmalar.',path:'/blog/',lang:'uz',
 body:`<div class="wrap reading-page"><div class="kicker"><a href="${href('/')}">Bosh sahifa</a> / Blog</div><h1>Qo‘llanmalar</h1><p class="intro">O‘zbek yozuvlari va matnni o‘girish bo‘yicha amaliy maqolalar.</p><div class="article-list">${articleList(articles)}</div></div>`});
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
await writeFile('dist/index.html',home);
await mkdir('dist/blog',{recursive:true});
await writeFile('dist/blog/index.html',blog);
for (const a of articles) {
 const path = articleLink(a);
 const schema = {'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.description,inLanguage:'uz', ...(site ? {mainEntityOfPage:site+path} : {})};
 const body = `<article class="wrap reading-page prose"><div class="kicker"><a href="${href('/')}">Bosh sahifa</a> / <a href="${href('/blog/')}">Blog</a></div><p class="article-meta">${a.category} · ${a.time}</p><h1>${escape(a.title)}</h1><p class="intro">${escape(a.description)}</p>
 ${a.sections.map(([heading,copy,example])=>`<section><h2>${escape(heading)}</h2><p>${escape(copy)}</p><h3>Misol</h3><p class="example">${escape(example)}</p></section>`).join('')}
 <p>Matnni sinab ko‘rish uchun <a href="${bot}">Uzb Alifbo Bot’ni Telegram’da oching</a>.</p>
 <aside class="related"><h2>Yana o‘qing</h2>${articles.filter(b=>b!==a).slice(0,2).map(b=>`<a href="${href(articleLink(b))}">${escape(b.title)} →</a>`).join('')}<a href="${href('/blog/')}">Barcha qo‘llanmalar →</a></aside></article>`;
 await mkdir('dist'+path,{recursive:true});
 await writeFile('dist'+path+'index.html',shell({title:a.title+' — Uzb Alifbo Bot',description:a.description,path,lang:'uz',body,schema}));
}
const paths = ['/', '/blog/', ...articles.map(articleLink)];
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\n'+(site ? 'Sitemap: '+site+'/sitemap.xml\n' : ''));
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${site ? paths.map(p=>`<url><loc>${escape(site+p)}</loc></url>`).join('') : ''}</urlset>\n`);
console.log('Built',paths.length,'pages.' , site ? '' : 'Set SITE_URL for canonical URLs and sitemap entries.');
