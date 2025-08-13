# Zahed Khatooni — Personal Website

A modern, responsive, single‑page website for Dr. Zahed Khatooni. Built with plain HTML/CSS/JS for easy hosting anywhere.

## Quick start

- Open `index.html` in your browser to preview locally.
- Edit content directly in `index.html` (search for bracketed placeholders like `[Institution]`).
- Styles live in `styles.css`. Behavior lives in `script.js`.

## Customize

- Name and tagline: `index.html` → `hero` section.
- Portrait: update the `img` `src` in the header brand area.
- About, Research, Publications, Projects, Teaching: replace placeholder text in each section.
- Email links: update `zahed.khatooni@research.example` in `index.html` and `script.js`.
- Social links: footer `LinkedIn`, `ORCID`, `Twitter` anchors.
- CV: upload your file to `assets/zahed_khatooni_cv.pdf` and keep the same link.
- Colors: adjust CSS variables in `:root` and `[data-theme="dark"]` in `styles.css`.

## Deploy

You can host this anywhere that serves static files:

- GitHub Pages: push this folder to a repo and enable Pages from the `main` branch root.
- Netlify/Vercel: drag‑and‑drop the folder or connect the repository.
- Any web server: serve the directory root so `index.html` is at `/`.

## Accessibility & features

- Semantic HTML, keyboard‑navigable, skip link, and reduced‑motion respect.
- Light/dark theme toggle with preference saved to `localStorage`.
- Responsive grid/cards layout and sticky header.

## Structure

```
/workspace
  ├─ index.html
  ├─ styles.css
  ├─ script.js
  └─ assets/
       └─ favicon.svg
```

## License

This template is provided as‑is. Replace placeholder content with accurate information before publishing.
