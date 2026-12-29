# Hey Friend Design Shop

Static site for [heyfriend.design](https://heyfriend.design/). GitHub Pages can serve the repo root with no build step.

## What Pages serves

- `index.html` — the studio site
- `styles.css`, `app.js` — local styles and interactions
- `images/`, `fonts/`, `favicon.png`, `og.jpg` — local assets with relative paths
- `CNAME` — `heyfriend.design`
- `.nojekyll` — empty, so Pages does not run Jekyll

The quote form is static. It validates in the browser, shows a summary, and opens a pre-filled `mailto:heyfrienddesign@gmail.com` message. Nothing is posted to a server.

## Edit

Change the copy or layout in `index.html`, styles in `styles.css`, and interactions in `app.js`. Portfolio images live in `images/`.

Preview locally:

```bash
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## Deploy

Commit the root files and push to `main`. Enable GitHub Pages and DNS separately; this repository only holds the site files.

```bash
git add -A
git commit -m "Update the Hey Friend site"
git push origin main
```
