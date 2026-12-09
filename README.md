# capybara-web

The product page for [Capybara](https://github.com/ThomasBirkmaier/capybara), an iPhone app for strength training and indoor cycling.

The product page is plain HTML, CSS and JavaScript with no build step and no dependency: open `index.html` in a browser, or serve the folder with any static file server. The docs next to it are an [Astro Starlight](https://starlight.astro.build) site in `docs-site/`, dressed in the same design. The workflow `pages.yml` puts both together on GitHub Pages, with the docs under `/docs/` and the app's specification under `/spec/`.

| Path | Contents |
| --- | --- |
| `index.html` | the page |
| `assets/site.css` | all styles, light and dark |
| `assets/scene.js` | the isometric scene, drawn on a 2D canvas |
| `assets/screens/` | app screenshots, taken with the app's demo data |
| `assets/app-store-badge-{black,white}.svg` | Apple's "Download on the App Store" badge, unchanged from Apple's marketing tools (Apple's artwork; a copy for the docs sits in `docs-site/public/`) |
| `assets/fonts/` | Hanken Grotesk and Martian Mono, under the SIL Open Font License |
| `legal-notice.html`, `privacy.html` | legal pages |
| `docs-site/` | the docs (`npm ci && npm run dev` there to work on them) |
| `spec/` | the app's specification as exported by [ReqSeq](https://thomasbirkmaier.github.io/ReqSeq-web/) ([repository](https://github.com/ThomasBirkmaier/ReqSeq)), pushed by the app's checks |
| `spec-theme/` | dresses that export in the docs' theme when the site is published |

Nothing is loaded from other servers, on the product page or in the docs.
