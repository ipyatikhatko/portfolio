# Ilya Pyatikhatko — Portfolio

A Next.js portfolio and recruiter-friendly visual CV, based on `public/Ilya_Pyatikhatko_CV.pdf`.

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

- `/`: professional overview, selected engineering work and contact actions.
- `/cv`: complete HTML CV, achievement jump navigation, animated experience timeline, keyword emphasis, education, PDF download and print styles.
- `/Ilya_Pyatikhatko_CV.pdf`: the original, current downloadable CV.
- `/robots.txt`, `/sitemap.xml`: crawler configuration and canonical routes. Sitemap entries require a configured production origin.
- `/llms.txt`, `/llm.txt`: plain-text profile and source discovery for language-model tools.
- `/socials`: permanent redirect to the home contact section.
- The previous PDF URL redirects permanently to the updated document.

`src/lib/profile.ts` owns shared profile, experience and expertise data. Keep it synchronized with the source PDF. Contact actions use email, Telegram (`https://t.me/ep1s0de`) and GitHub; there is no message-collection backend.

`PRODUCT.md` records the brief and verified content constraints. `DESIGN.md` records the visual system. `docs/cv-source.txt` preserves the extracted source for future content updates. Existing legacy components remain in the repository for reference but are not used by the new routes.

## Accessibility and motion

Semantic HTML and server-rendered CV content, a skip link, visible focus indicators, mobile menu keyboard management, native anchor links, reduced-motion handling and CV print styles. JavaScript enhances the timeline and reading navigation; the content is available without it.

Route navigation uses the native View Transition API through `next-view-transitions`. The persistent header stays steady while content crossfades. Unsupported browsers use standard Next.js navigation. Same-page anchors and reduced-motion navigation skip route snapshots. The adapter patch in `patches/` also prevents hash-only history changes from triggering snapshots; preserve it when updating the dependency.

Run animation and navigation regression tests with `node --test tests/*.test.cjs`.
