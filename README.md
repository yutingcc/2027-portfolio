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

The homepage and its introduction live in `app/page.js`. The gallery groups are defined in `app/projects.js`. Edit the design case studies in `app/design-projects.js` and `app/case-study-media.js`, and the motion work in `app/video-projects.js`. Each project needs a unique URL slug. The shared template in `app/work/[slug]/page.js` generates a detail page for every project during the build.

The Zealandia case study is defined in `app/zealandia.js`. Its proposal images are stored in `public/images/zealandia/`, and its two motion clips use the original Vimeo players.
