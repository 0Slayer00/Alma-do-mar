# Project memory

## Product intent & audience

- Restaurant website for **Alma Do Mar – Sushi** in Matosinhos, Portugal.
- Audience: restaurant guests (locals and visitors) browsing menu, gallery, and making reservations.
- Site language: Portuguese (pt-PT).
- Single-page animated website with sections: Hero, About (Sobre), Menu, Gallery (Galeria), Reservations (Reservas), Contact, Footer.
- Deployed to **GitHub Pages** as a project site: `https://0slayer00.github.io/Alma-do-mar/` (repo: `0slayer00/Alma-do-mar`).

## Brand personality & voice

- Elegant, refined, ocean-inspired tone befitting a sushi restaurant tied to Matosinhos' fishing heritage (lota).
- Copy in Portuguese; highlights tradition ("12 anos de história"), craftsmanship (omakase, saké).

## Visual design & UX direction

- Dark theme with gold accents and turquoise "sea" details.
- Elegant serif/display typography for the restaurant name; refined card layouts.
- Animations: hero image rotation with slow zoom (Ken Burns), scroll-triggered reveal animations (custom React hook), animated marquee strip of specialties (sushi, sashimi, omakase, saké).
- Interactive menu with tabs (Sushi, Rolls, Entradas, Sobremesas), dish cards with prices/photos, signature dishes highlighted.
- Gallery: grid with hover zoom.
- Reservation form: name, phone, date, time, party size, with animated confirmation (frontend-only).
- Contact: Matosinhos map embed, hours, contacts, social links in footer.
- Fully responsive; icon set: lucide-react (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Vite + React + Tailwind; `@/` path alias for imports (per `.bolt/prompt`); no extra UI packages.
- **GitHub Pages deployment history**: initial white screen was caused by absolute asset paths under a subpath. Later, the live URL was serving the raw `index.html` from branch `main` (requesting `/src/main.tsx` → 404) because the Pages source was misconfigured as "GitHub Actions" while GitHub ran a Jekyll deploy of `main`. Final fix:
  - Vite `base` set to `/Alma-do-mar/`.
  - Workflow publishes only the `dist` folder and creates/updates a `gh-pages` branch, with `.nojekyll`.
  - Pages source switched to **Deploy from a branch → gh-pages → /(root)**.
- Routing is anchor-based (`#menu`, `#reservas`...) — safe on GitHub Pages, no router needed.
- All images are external (Pexels URLs); no local asset path issues.
- Do not alter design or content when making infrastructure/deployment changes (user constraint).
- TheFork content could not be scraped; used sushi stock photos and a plausible menu. Real photos/menu pending from user.
- Favicon escaped-character issue fixed previously; build and typecheck pass.

## Open questions & assumptions

- Real menu items, prices, and photos from TheFork needed — awaiting user link or content.
- Reservation form is not connected to a backend; confirmation is simulated until a booking system is requested.
- Assumed contact details, hours, and map location are placeholders; confirm real address and phone.
- "12 anos de história" claim taken from creative direction — verify with owner.
- User must still switch Pages source to `gh-pages`/(root) and redeploy; confirm the live site works after that.