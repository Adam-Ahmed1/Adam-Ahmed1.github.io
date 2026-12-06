# Adam Ibrahim · Portfolio

My software development portfolio, published at https://Adam-Ahmed1.github.io/.

It is a plain static site: HTML, CSS and JavaScript with no build step. Push to `main` and GitHub Pages publishes it. Browsers may keep the old version for up to 10 minutes.

## What's where

```
index.html          Home page: hero, project cards, about, contact
styles.css          Styles shared by every page (contents list at the top)
script.js           Shared behaviour: theme switch, project filters and carousel, sidebar links
theme.js            Applies the saved light/dark theme before the page paints
favicon.svg
assets/             Images used on the home page
projects/<name>/    One folder per project page: index.html, its images, and any page-only CSS/JS
```

## Preview locally

From this folder, run:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Common changes

**Add a project**
1. Copy a project folder, such as `projects/doordash/`, rename it, and rewrite its `index.html`. Each sidebar link (`href="#section-id"`) must match a section's `id`.
2. In `index.html`, copy one `<article class="project-card">` and edit it. Set `data-category` to `guc` or `independent`. The filter counts and the carousel update by themselves.
3. If you want the new page in the chain of "Next: …" links at the bottom of each project page, update the link on the page before it.

**Change colours or fonts.** Edit the variables at the top of `styles.css` (section 1). The dark theme comes first, then the light theme.

**Change how something looks.** Find its class in the HTML, then search `styles.css` for that class. Some classes appear twice: once in the original design and once in the "Slate and indigo redesign" (section 10). For each screen size, every property is set in only one of them. A page's own styles are in `projects/<name>/*.css`.

## Conventions

- Files use CRLF line endings, UTF-8 and 2-space indentation (see `.editorconfig`).
- In HTML, keep text and inline elements (links, `<span>`, `<code>`) on one line. A line break between two inline elements shows up as a space on the page.
- Keep `<pre>` blocks on one line too, because line breaks inside them are shown as written.
- The site has no inline `style="…"` attributes. Put styles in a stylesheet instead.
