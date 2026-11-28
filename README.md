# Cao Yuting — Graphic Design Portfolio

A portfolio homepage and individual project pages built with the Next.js App Router. The homepage layout is inspired by the Satto Studio template listing for Orchard Studio.

## Run locally

Requires Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` to export the site to `out/`.

## Edit the page

The homepage and its introduction live in `app/page.js`. Edit project content in `app/projects.js` and replace artwork in `public/images/`. Each project needs a unique URL slug. The shared template in `app/work/[slug]/page.js` generates a detail page for every project during the build.

The Zealandia case study is defined in `app/zealandia.js`. Its proposal images are stored in `public/images/zealandia/`, and its two motion clips use the original Vimeo players.
