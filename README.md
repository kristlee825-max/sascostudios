# Sasco Studios website

Built with Eleventy (11ty). Edit files in `src/`, and the site rebuilds into `_site/`.

## Add a case study
Duplicate a file in `src/case-studies/`, rename it (the file name becomes the web address), and edit the top block (title, description, org, kind, when, order) and the text below it. For real images, set `src` on each `gallery` item, for example `src: "/assets/img/case-studies/my-shot.jpg"`, and save the file in `src/assets/img/case-studies/`. Leave `src` empty to show the placeholder illustration.

## Add a post
Duplicate `src/writing/_TEMPLATE-copy-me.md`, rename it, fill it in, and delete `draft: true` when ready. The Writing link, RSS feed and sitemap entries appear automatically once there is a published post.

## Run locally
`npm install` then `npm start`.

## Deploy on Vercel
Framework preset: Eleventy (or Other). Build command: `npx @11ty/eleventy`. Output directory: `_site`.

## Other
Site-wide details (name, booking link, domain) are in `src/_data/site.js`. The `/audit/` and `/audit-b/` landing pages live in `src/audit*` and are copied as-is. The Google Apps Script for the lead form is in `tools/`.
