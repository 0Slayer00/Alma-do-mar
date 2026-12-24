# Project memory

## Product intent & audience

- Restaurant website for **Alma Do Mar – Sushi** in Matosinhos, Portugal.
- Audience: restaurant guests (locals and visitors) browsing menu, gallery, and making reservations.
- Site language: Portuguese (pt-PT).
- Single-page animated website with sections: Hero, About (Sobre), Menu, Gallery (Galeria), Reservations (Reservas), Contact, Footer.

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
- TheFork (thefork) content could not be scraped; used professional sushi stock photos and created a plausible menu. Real photos/menu pending from user.
- Fixed an escaped-character issue in favicon; verified build and typecheck pass.

## Open questions & assumptions

- Real menu items, prices, and photos from TheFork needed — awaiting user link or content.
- Reservation form is not connected to a backend; assume confirmation is simulated until a booking system is requested.
- Assumed contact details, hours, and map location are placeholders/verosimil; confirm real address and phone.
- "12 anos de história" claim taken from creative direction — verify with owner.