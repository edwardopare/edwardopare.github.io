# edwardopare.github.io

Source for my portfolio: https://edwardopare.github.io/

Plain HTML, CSS and a little JavaScript. There is no build step.

| Path | Contents |
|---|---|
| `index.html` | Home page: projects, experience, skills, contact |
| `work/` | One page per case study |
| `styles.css` | All styles. Colours and fonts are variables at the top, for light and dark themes |
| `script.js` | Theme switch |
| `assets/` | Images, favicon and link preview |

## Preview locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Add a case study

1. Copy a page in `work/` and edit its text, title, description and canonical URL.
2. Link to it from `index.html`.
3. Add its address to `sitemap.xml`.

The header and footer are repeated in every page, so change them in each file.
