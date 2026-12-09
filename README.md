# Ilya Pyatikhatko — Portfolio

A creative developer and product builder portfolio with interactive ASCII 3D art and an accessible visual CV, based on `public/Ilya_Pyatikhatko_CV.pdf`.

## Development

Use Node.js 26 and pnpm 10.34.9 (pinned in `package.json`).

```sh
pnpm install
pnpm dev
```

## Production

Set `NEXT_PUBLIC_SITE_URL` to your public origin before building (for example, your own `https://` domain). On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when the explicit value is absent. This enables absolute canonical URLs, sitemap entries and social image URLs. The domain must be an origin without a path. See `.env.example`.

```sh
pnpm build
pnpm start
```

Do not build while the development server is running: both use `.next`. Stop development first, or preview the finished build with `pnpm start --port 3002`.

## Content and routes

- `/`: creative developer introduction, inspectable ASCII assembly, selected work and collaboration actions.
- `/cv`: complete HTML CV, achievement jump navigation, animated experience timeline, keyword emphasis, education, PDF download and print styles.
- `/Ilya_Pyatikhatko_CV.pdf`: the original, current downloadable CV.
- `/robots.txt`, `/sitemap.xml`: crawler configuration and canonical routes. Sitemap entries require a configured production origin.
- `/llms.txt`, `/llm.txt`: plain-text profile and source discovery for language-model tools.
- `/socials`: permanent redirect to the home contact section.
- `/opengraph-image`: generated social preview using the same projected ASCII geometry as the homepage.
- The previous PDF URL redirects permanently to the updated document.

`src/lib/profile.ts` owns shared profile, experience and expertise data. Keep it synchronized with the source PDF. Contact actions use email, Telegram (`https://t.me/ep1s0de`) and GitHub; there is no message-collection backend.

`PRODUCT.md` records the brief and verified content constraints. `DESIGN.md` records the visual system. `docs/cv-source.txt` preserves the extracted source for future content updates. Existing legacy components remain in the repository for reference but are not used by the new routes.

## Accessibility and motion

Semantic HTML and server-rendered CV content, a skip link, visible focus indicators, mobile menu keyboard management, native anchor links, reduced-motion handling and CV print styles. JavaScript enhances the timeline and reading navigation; the content is available without it.

`NavigationProvider` exposes `useSiteRouter()` for programmatic navigation; `TransitionLink` routes internal links through it. Page changes use `next-view-transitions` to await App Router commits. Same-page anchors use native snapshots around an instant viewport update, preserve Next.js history state, save scroll positions and move focus after the transition. Same-page Back/Forward entries use that same path. Interrupted snapshots cannot apply stale scroll or focus updates.

Reduced-motion preferences and unsupported browsers bypass snapshots while retaining navigation and focus. External handlers, downloads and modified clicks remain browser-native. The adapter patch in `patches/` prevents its own history listener from duplicating same-page transitions; preserve it when updating the dependency. The initial skip link remains immediate for keyboard access.

The ASCII assembly projects three sampled slabs into a depth-buffered character field. Its layers represent interface, system and delivery. It has pause controls, stops offscreen and in hidden tabs, and stays static with reduced motion. A server-rendered text version remains visible before JavaScript initializes.

Run animation and navigation regression tests with `node --test tests/*.test.cjs`.
