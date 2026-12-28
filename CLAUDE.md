# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Emmanuel Estorba's personal portfolio: a static one-page site (plain HTML, CSS and JavaScript, no build step, no framework, no package manager). Published with GitHub Pages from the `main` branch root: https://ymanej-ux.github.io/portfolio/

## Run and test

- Local server: `python -m http.server 8001`, then open http://localhost:8001/ (same as `.claude/launch.json`, name `portfolio`).
- There are no automated tests or linters. Test by hand in the browser: phone width (375px) first, then tablet and desktop; check the Console for errors (including Content-Security-Policy errors); keyboard-only with Tab, Shift+Tab, Enter and Esc; and `prefers-reduced-motion`.
- After a push, GitHub Pages takes about 1–2 minutes. Check the live page, not only localhost.

## How the page is put together

- `index.html` holds all content: hero (photo, status pill), About, Services (for small business clients abroad: English only, remote work), Skills (grouped), Projects, Contact. It also holds the SEO and sharing data in `<head>`: meta description, Open Graph and Twitter tags (`images/share.png`, 1200x630), and JSON-LD (`knowsAbout` lists the skills). Keep the JSON-LD, Skills section and project tags consistent with each other.
- **Content-Security-Policy** is a `<meta>` tag in `index.html`. Only same-site files are allowed, plus `api.web3forms.com` for the form and Cloudflare Web Analytics (`static.cloudflareinsights.com` script, `cloudflareinsights.com` connect). This means no inline `<script>` code, no `style="..."` attributes, and no outside fonts or scripts unless the CSP line is changed on purpose.
- **Cache-busting:** `style.css?v=N` and `gallery.js?v=N` in `index.html`. Raise the number whenever that file changes, or returning visitors keep the old copy.
- `style.css` uses CSS variables and a spacing scale (`--space-1` … ). Animations are CSS only: hero entrance animations, and scroll reveal inside `@supports (animation-timeline: view())`. Everything turns off under `prefers-reduced-motion`. Animate only `opacity` and `transform`/`translate`.
- **Projects** are `<article class="card">` in a two-column grid. `card-featured` makes a card full width (bento grid; screenshots beside text from 900px). Each card has `<ul class="tags" aria-label="Built with">`; only list technology actually used.
- **Screenshots:** a `.gallery` of `<a class="gallery-item" href="big.webp"><img …></a>`. `gallery.js` shows 1 big + 3 thumbnails (the `VISIBLE` constant must match `style.css`), adds the "+N" label, and opens the `<dialog>` lightbox (mouse, keyboard and swipe). Images are WebP with `width`, `height`, `loading="lazy"` and a descriptive `alt`. The only image without lazy loading is the hero photo. The first 4 images of each gallery use a small copy in `src` (`name-small.webp`: 900px wide for the first, 360px for the other three); `href` keeps the full-size file for the lightbox.
- **Contact form:** `contact.js` validates fields with friendly messages, then posts to Web3Forms (the `access_key` in the form is a public key by design). Without JavaScript the form still posts directly.
- `sitemap.xml`, `robots.txt` and `googlecd25d86c76499040.html` (Google Search Console verification) are for search engines; do not delete them.

## Design rules

`design-rules.md` (written in Cebuano) holds the owner's 12 design rules and WCAG checklist. Follow it: spacing scale, body text at least 16px, line length 50–75 characters, one primary button, tap targets at least 48px, hover only inside `@media (hover: hover)`, contrast 4.5:1 for text, one `<h1>`, skip link, visible `:focus-visible` styles.

## Related repositories (separate folders, not in this repo)

The Projects section links to demo sites, each its own repo under `ymanej-ux` on GitHub Pages: `carinderia` (the reusable small business template), `demo-salon-cebu`, `demo-resort-elnido`, `demo-tutoring-davao`, and `demo-english-tutoring` (a landing page). Their screenshots live here in `images/`.

## How I work

- I am learning, so explain every change in simple words. (Reply in Cebuano, as my personal CLAUDE.md says; keep code and technical terms in English.)
- Design for phones first.
- Never delete a file without asking me.
- Always tell me how to test a change.
- After each finished task, commit with a clear message.
- My course notes are in `PROGRESS.local.md`. The file is private: Git ignores it, so never commit it.
