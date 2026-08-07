# Make Rocket and Flying Science Easy

A pure static educational visual reference for aeronautical and aerospace engineering. The site contains 100 searchable, filterable, individually animated inline-SVG technical diagrams styled as warm-gray thin-line blueprint art.

## Run locally

No build step is required. Serve the repository root with any static file server so `fetch()` can load `data/diagrams.json`:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## GitHub Pages deployment

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set **Branch** to `main` and the folder to `/ (root)`.
5. Click **Save**. GitHub Pages will publish `index.html`, `css/`, `js/`, `data/`, and `svg/` directly with no CI or backend.

## Implementation notes

- Plain HTML, CSS, and vanilla JavaScript only.
- `anime.js` v3 is loaded from the requested CDN.
- Diagram metadata lives in `data/diagrams.json`.
- The grid and modal render hand-built inline SVG elements so individual paths, circles, panels, labels, and mechanisms can be animated part-by-part.
- `IntersectionObserver` starts card animations only when diagrams approach the viewport.
