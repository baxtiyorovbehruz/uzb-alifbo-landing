# Uzb Alifbo Bot landing

A dependency-free static site generated with Node.js. The project directory was empty at the start; the related bot implementation was consulted for supported conversion directions.

## Run locally

Requires Node.js 18 or later.

```sh
npm run dev
```

Open http://127.0.0.1:3000. Run `npm test` to build and check all generated pages and internal links.

## Deploy

Set the public origin at build time, for example

```sh
SITE_URL=https://your-domain.example npm run build
```

Publish the contents of `dist/` to a static host that serves directory index files. The origin supplies canonical URLs, Open Graph URLs and sitemap entries. Without it, local builds omit canonical URLs and produce an empty sitemap. The site assumes deployment at the domain root.

## Hero artwork

The brief referred to an uploaded cover, but the available attachment contained only text. The default hero uses a typographic conversion preview with subtle winter sprig artwork. To use the original image, place it in `public/` as `hero-cover.png`, `hero-cover.jpg`, `hero-cover.webp` or `hero-cover.avif` and rebuild. Only one such file should be present. Adjust the image alt text and caption in `src/build.js` to describe the supplied image. The original file is copied without recompression.

## Structure

- `src/build.js` generates the landing page, blog index, six articles and SEO files.
- `src/articles.js` holds the Uzbek guides.
- `public/style.css` contains responsive styles and reduced-motion support.
- `public/winter-sprig.svg` supplies the subtle winter decoration.
- `src/check.js` verifies generated routes and local links.
