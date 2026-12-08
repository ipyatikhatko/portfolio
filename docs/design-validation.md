GATE: OPEN 64 (rounds used up)

# Redesign validation

The production build passes. The design kit gate has 64 unresolved findings and must not be described as a pass. No formal waivers were added. Every finding is reproduced below.

## View Transition follow-up

Native View Transitions now crossfade routes in 220 ms while keeping the header steady. Mobile menu open/close uses interruptible CSS transitions. Same-page anchors, reduced-motion navigation, keyboard actions and unsupported browsers preserve normal navigation. Initial hero motion does not replay on route changes.

- Production build, TypeScript, ESLint, all 17 animation/navigation regression tests and whitespace checks pass.
- Headless Chrome checks pass for native transitions, achievement scrolling, Back/Forward, mobile menu navigation, Escape focus restoration, reduced motion and unsupported-API fallback, with no browser exceptions.
- Normal/reduced route captures and mobile menu entrance/exit captures are preserved locally in `.taste-skill/view-transitions/`. An independent motion review found no material fixes within those captured interactions. Captures establish sampled visual continuity; they do not establish runtime frame rate or broad browser coverage.
- The pinned route adapter has a package patch preventing hash-only and reduced-motion history changes from starting snapshots. Regression tests execute the installed adapter to verify the patch remains applied.
- The original 64 design-gate findings below remain open; this motion follow-up does not waive them.

## Implemented design

Kind: service, personal engineering portfolio. Dealt palette: cool-grey-cobalt (#eef0f3 / #0b0c0e / #1f2de6), a cool neutral surface and clear blue action color appropriate to professional engineering content. Dealt pairing: Bricolage Grotesque / Figtree. Dealt hero: word, re-dealt because there is no suitable client photograph. Actual navigation: overview, work, visual CV, contact. Rhythm: open content and alternating neutral/white surfaces, with a cobalt contact band. Solid/outline controls and a wordmark. Word-highlight moment on each page; no shader, scene, stock photography or fabricated project UI.

Voice: first person, factual, technically specific, with professional claims taken from the current supplied CV. Confidential projects stay anonymous. No invented employer names, metrics, testimonials, availability dates or contact-response promises. No assumed facts, coined brand names, stand-in photos, client asset slots or enquiry form. Contacts are real and follow the user’s request; Telegram was explicitly provided in chat.

## Verification completed

- `pnpm build`: passed compilation, lint and type validation; all routes generated. Production origin warnings remain until the real domain is configured.
- `git diff --check`: passed.
- Both pages were captured and visually reviewed at 1440, 1024, 820, 768 and 390 pixels. No horizontal overflow was reported by the screenshot runs.
- Read-only HTTP checks: pages, stylesheets, PDF, robots.txt, sitemap.xml, llm.txt, llms.txt, share image and favicon return successfully.
- All local fragment targets match their links. Both pages contain one H1. Person structured data parses and contains the correct name and Telegram URL.
- The downloaded CV matches the supplied PDF byte for byte. The previous PDF path returns a permanent redirect to it.
- The CV is server rendered. Reduced-motion and print styles are implemented; a complete browser test with JavaScript disabled, browser print preview and every keyboard interaction was not separately performed.
- The final automated home gate reports no off-viewport, overlap, tap-size, invisible-focus, missing-asset or text-contrast failure. This is not a complete accessibility certification.

## Performance

- home, 1440px: 0 failures; transfer 212.1 KiB; layout shift 0.000; broken requests 0. Warnings: host CPU load (before/after).
- home, 390px: 0 failures; transfer 212.1 KiB; layout shift 0.000; broken requests 0. Warnings: host CPU load (before/after).
- cv, 1440px: 0 failures; transfer 215.5 KiB; layout shift 0.000; broken requests 0. Warnings: none.
- cv, 390px: 0 failures; transfer 215.5 KiB; layout shift 0.000; broken requests 0. Warnings: none.

These are local headless Chrome measurements, not production field Core Web Vitals. The homepage timing run warned about host CPU load. Browser coverage does not include Safari or Firefox.

## Copy checks

- Home: 0 failures, 1 warning for two paired-fragment headings. Kept to express the contrast in scope between frontend depth and full-stack delivery.
- CV: 0 failures, 1 warning for date-range dashes. Kept because the dates occur in the experience list and navigation; they are not rhetorical prose dashes.

## Deployment configuration

Set `NEXT_PUBLIC_SITE_URL` to the real production origin before building; Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` is also supported. Canonical URLs and sitemap entries are intentionally absent until an origin is known. With no origin, Next.js resolves social image URLs against its localhost fallback. No public domain was supplied in the conversation.

Impeccable context loading could not initialize because its engine was unavailable and its cache directory was not writable. Its project and craft references were read directly. Visual checks used the taste skill’s scripts; no claim is made that the Impeccable executable ran successfully.

## Interpretation of the open design gate

The gate expects its exact marketing layout system: full-screen sections including the footer, a specific column grid, imagery in feature sections, equal heading sizes, and raw CSS asset names. The implemented portfolio uses open editorial rows and natural section heights; the CV prioritizes reading and achievement navigation. Those choices do not make the automated findings disappear. The motion-layer finding is a bundle-detection limitation: the kit CSS is imported through Next.js, and the original JS module is served unchanged. The remaining layout and composition findings are open for design review, not silently waived.

## Every open finding

1. **no-visual** — main#main > section.hero "Full-stack engineer. Product-minded."

   no picture, effect or mock in this section; a feature section needs a visual

   Checker recommendation: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits

2. **no-visual** — section#work "Selected engineering work."

   no picture, effect or mock in this section; a feature section needs a visual

   Checker recommendation: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits

3. **no-visual** — main#main > section.expertise-section "Depth where it matters. Range where it h"

   no picture, effect or mock in this section; a feature section needs a visual

   Checker recommendation: give the section a visual: a UI fragment on a ground, real icons, or a photograph that fits

4. **text-only** — section#contact "Good software starts with a conversation"

   the closing section is only text: no picture, icon, mock or effect in it

   Checker recommendation: give the section a visual: a photograph that fits, the real icons, or a UI fragment on a ground

5. **button-styles** — (the page)

   3 button styles on the page: soft, fill #1f2de6 x2 ("Contact Ilya"); soft, outline #aab0ba x2 ("Read my CV"); soft, fill #ffffff x1 ("Contact Ilya")

   Checker recommendation: one primary and one secondary button: one shape, one height per size, one label size

6. **copy-headings** — div.work-list > article.work-row:nth-of-type(1) > div.work-meta > h3 "AIM"

   "AIM" names no product, part, place or section (3 headings like it; at most one brand line per page) (and 2 more like it: "Incode Group", "Data & real-time")

   Checker recommendation: name the thing in every heading: the product, a part, the place or a section noun

7. **heading-scale** — h2#contact-title "Good software starts with a conversation"

   h2 headings in 3 sizes, 48px ("Depth where it matters. ") to 64px (x1.33)

   Checker recommendation: size headings by level: the h1 largest, one size per level, each level below the one above

8. **section-gaps** — main#main > section.expertise-section / section#contact

   244px between these sections, +64% against the median 149px of gaps at a change of ground

   Checker recommendation: use one gap between sections (all within 25% of each other)

9. **motion-layer** — html[data-motion]

   the page marks <html data-motion> but motion.css is not loaded: buttons, links, cards and photos answer nothing on hover

   Checker recommendation: link assets/motion/motion.css after cards.css and keep data-motion on <html> (both, or neither)

10. **section-tile** — section#work "Selected engineering work."

   the section is 1088px tall (1.21 screens at 1440x900), not one screen or two: the screen one screen on from its top (scroll 1800px) shows 100px of it and 712px of the next section, its heading "Engineering with the whole pro" on screen

   Checker recommendation: set every section after the hero to one screen or two (height: calc(var(--h,1) * 100vh)) and fit its content above --padb

11. **section-height** — footer.site-footer "Ilya PyatikhatkoFull-stack software engi"

   the section is 125px tall (0.1 screens), 775px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)

   Checker recommendation: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit

12. **section-height** — section#contact "Good software starts with a conversation"

   the section is 435px tall (0.5 screens), 465px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)

   Checker recommendation: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit

13. **section-height** — main#main > section.expertise-section "Depth where it matters.Range where it he"

   the section is 628px tall (0.7 screens), 272px short of one screen (900px): every section after the hero is one screen or two, 2px either way (and 2 more like it: "Selected engineering wor", "Engineering with the who") (SR-2)

   Checker recommendation: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit

14. **section-air** — section#work > div.wrap > div.work-list "AIM2025 — PresentA business platform, mo"

   a top border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3)

   Checker recommendation: take the rule out: sections and their parts are parted by their ground and the air between them

15. **section-air** — main#main > section.perspective-section.mo-wh > div.wrap > div.perspective-bottom "Architecture ownership. Code review. Men"

   a top border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3)

   Checker recommendation: take the rule out: sections and their parts are parted by their ground and the air between them

16. **one-section** — section#contact "Good software starts with a conversation"

   the screen at scroll 2798px (the top of section 4) shows 272px of section 5 and the content of 2 sections, over 24px each beside section 4: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)

   Checker recommendation: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks

17. **one-section** — main#main > section.expertise-section "Depth where it matters.Range where it he"

   the screen at scroll 3086px (the top of section 5) shows 252px of section 4 and the content of 3 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)

   Checker recommendation: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks

18. **one-heading** — h2#expertise-title "Depth where it matters.Range where it he"

   headings of two sections show whole on one screen at 5 of 62 scroll positions (8.1%; at scroll 2150, 2200, 2250, 2300px), here with "backend": at most 3% on a desktop (SR-5)

   Checker recommendation: make the sections one screen tall so their headings sit a screen apart and two never share one

19. **container-edges** — a.skip-link "Skip to content"

   a <a> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)

   Checker recommendation: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing

20. **container-edges** — header.site-header "ilya.pOverviewSelected workVisual CVCont"

   a <header> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)

   Checker recommendation: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing

21. **container-edges** — footer.site-footer "Ilya PyatikhatkoFull-stack software engi"

   a <footer> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (and 1 more like it: "Full-stack engineer.Prod") (SR-6)

   Checker recommendation: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing

22. **container-edges** — section#contact > div.wrap.contact-layout > div.contact-copy > p "Hiring an engineer or building a product"

   2 text blocks start on a left line at x 880, 800px from the container's left: text starts on the container's left, or on one split line (x 623, 732, 841) (also "elijah.pyatikhatko@gmail.com") (SR-6)

   Checker recommendation: start the text on the container's left, or on the one split line every split shares

23. **container-edges** — article.work-row:nth-of-type(1) > div.work-content > ul.tags > li:nth-of-type(1) "Next.js"

   3 text blocks start on a left line at x 459, 379px from the container's left: text starts on the container's left, or on one split line (x 623, 732, 841) (also "React", "Architecture") (SR-6)

   Checker recommendation: start the text on the container's left, or on the one split line every split shares

24. **container-edges** — div.work-list > article.work-row:nth-of-type(1) > div.work-content > h4 "A business platform, modernized."

   3 text blocks start on a left line at x 449, 369px from the container's left: text starts on the container's left, or on one split line (x 623, 732, 841) (also "Real-time SaaS, from MVP onward.", "Frontend ownership, beyond the c") (SR-6)

   Checker recommendation: start the text on the container's left, or on the one split line every split shares

25. **split-pair** — main#main > section.expertise-section > div.wrap.expertise-layout "Depth where it matters.Range where it he"

   the split's columns are off the page's one pair of lines: its right column starts at x 797, the first split's at 830; its right column starts at x 797, on none of the split lines 623 (k=5), 732 (k=6), 841 (k=7) (SR-8)

   Checker recommendation: start every split's right column on one shared line (wrap.left + k x (width + 24) / 12, k 5, 6 or 7; 6 on a place page) and end the left one 24px before it

26. **split-pair** — section#contact > div.wrap.contact-layout "Good software starts with a conversation"

   the split's columns are off the page's one pair of lines: its right column starts at x 880, the first split's at 830; its right column starts at x 880, on none of the split lines 623 (k=5), 732 (k=6), 841 (k=7) (SR-8)

   Checker recommendation: start every split's right column on one shared line (wrap.left + k x (width + 24) / 12, k 5, 6 or 7; 6 on a place page) and end the left one 24px before it

27. **split-pair** — main#main > section.hero > div.wrap.hero-wrap > div.hero-bottom "I’m Ilya. I build web applications from "

   the split's columns are off the page's one pair of lines: its right column starts at x 830, on none of the split lines 623 (k=5), 732 (k=6), 841 (k=7) (SR-8)

   Checker recommendation: start every split's right column on one shared line (wrap.left + k x (width + 24) / 12, k 5, 6 or 7; 6 on a place page) and end the left one 24px before it

28. **off-grid** — div.hero-bottom > div.hero-intro > div.hero-actions > a.btn.btn-outline "Read my CV"

   left edge at 200px, 4px off a common edge of its section at 204px (4 elements, like dt)

   Checker recommendation: move it onto the page margin, or the column edge its section uses

29. **off-grid** — article.work-row:nth-of-type(1) > div.work-content > ul.tags > li:nth-of-type(2) "OpenAPI"

   left edge at 88.5px, 8.5px off a common edge of its section at 80px (6 elements, like h3)

   Checker recommendation: move it onto the page margin, or the column edge its section uses

30. **edge-left** — section.hero.is-still dl.hero-facts "FocusArchitecture & product deli"

   starts at x 829.7; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

31. **edge-left** — #work p "Real systems. Different challeng"

   starts at x 1111.6; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

32. **edge-left** — #work p "Replaced legacy data access with"

   starts at x 448.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

33. **edge-left** — #work ul.tags "Next.jsOpenAPIFastAPIRBAC"

   starts at x 448.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

34. **edge-left** — #work p "Led frontend implementation thro"

   starts at x 448.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

35. **edge-left** — #work ul.tags "ReactTypeScriptTanStackSocket.IO"

   starts at x 448.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

36. **edge-left** — #work p "Set technical direction for an e"

   starts at x 448.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

37. **edge-left** — #work ul.tags "ArchitectureReal-time dataMentor"

   starts at x 448.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

38. **edge-left** — section.expertise-section div.skill-rows "Interfaces & architectureReact ·"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

39. **edge-left** — section.expertise-section h3 "Interfaces & architecture"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

40. **edge-left** — section.expertise-section p "React · Next.js · TypeScript · T"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

41. **edge-left** — section.expertise-section h3 "Data & real-time"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

42. **edge-left** — section.expertise-section p "TanStack · WebSockets · Socket.I"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

43. **edge-left** — section.expertise-section h3 "Backend & integration"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

44. **edge-left** — section.expertise-section p "Node.js · NestJS · FastAPI · Pos"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

45. **edge-left** — section.expertise-section h3 "Delivery & quality"

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

46. **edge-left** — section.expertise-section p "AWS · Docker · GitHub Actions · "

   starts at x 796.8; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

47. **edge-left** — #contact div.contact-copy "Hiring an engineer or building a"

   starts at x 880; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

48. **edge-left** — #contact p "Hiring an engineer or building a"

   starts at x 880; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

49. **edge-left** — footer.site-footer div.footer-links "Telegram (opens in a new tab) Gi"

   starts at x 957.2; the lines are 80 and the column starts

   Checker recommendation: start it on the .wrap left line

50. **screen-short** — section.hero.is-still section.hero.is-still "Full-stack engineer.Product-mind"

   812px tall; one screen under the nav is 900px

   Checker recommendation: make the section one full screen (--h: 1, layout-v4.md section 2)

51. **screen-height** — #work section.work-section "Selected engineering work.Real s"

   1088px, 1.21 screens; a section is exactly one or two (--h)

   Checker recommendation: make the section exactly one or two screens (--h: 1 or 2)

52. **screen-short** — section.perspective-section.mo-wh section.perspective-section.mo-wh "Engineering with the whole produ"

   810px tall; one screen under the nav is 900px

   Checker recommendation: make the section one full screen (--h: 1, layout-v4.md section 2)

53. **screen-height** — section.perspective-section.mo-wh section.perspective-section.mo-wh "Engineering with the whole produ"

   810px, 0.90 screens; a section is exactly one or two (--h)

   Checker recommendation: make the section exactly one or two screens (--h: 1 or 2)

54. **neighbour-ground** — section.perspective-section.mo-wh section.perspective-section.mo-wh "Engineering with the whole produ"

   framed, 90px of section.expertise-section section.expertise-section "Depth where it matters.Range whe"'s ground shows

   Checker recommendation: end the ground with the section

55. **screen-short** — section.expertise-section section.expertise-section "Depth where it matters.Range whe"

   628px tall; one screen under the nav is 900px

   Checker recommendation: make the section one full screen (--h: 1, layout-v4.md section 2)

56. **screen-height** — section.expertise-section section.expertise-section "Depth where it matters.Range whe"

   628px, 0.70 screens; a section is exactly one or two (--h)

   Checker recommendation: make the section exactly one or two screens (--h: 1 or 2)

57. **neighbour** — section.expertise-section section.expertise-section "Depth where it matters.Range whe"

   framed, 162px of #contact section.contact-section "Good software starts with a conv" shows

   Checker recommendation: keep the next section's heading and picture out of this screen

58. **sparse** — #contact section.contact-section "Good software starts with a conv"

   its content fills 49% of its screen; merge it or give it its visual (0.55 is the aim)

   Checker recommendation: fill the section or make it a screen shorter

59. **hero-fold** — section.hero.is-still section.hero.is-still "Full-stack engineer.Product-mind"

   starts at y 88, not under the nav

   Checker recommendation: the hero fills the first screen alone, its button inside it

60. **edge-left** — #work h3 "AIM"

   starts at x 80; the lines are 24 and the column starts

   Checker recommendation: start it on the .wrap left line

61. **edge-left** — #work h3 "Confidential SaaS · B2B contract"

   starts at x 80; the lines are 24 and the column starts

   Checker recommendation: start it on the .wrap left line

62. **edge-left** — #work h3 "Incode Group"

   starts at x 80; the lines are 24 and the column starts

   Checker recommendation: start it on the .wrap left line

63. **neighbour** — #work section.work-section "Selected engineering work.Real s"

   framed, 19px of section.perspective-section.mo-wh section.perspective-section.mo-wh "Engineering with the whole produ" shows

   Checker recommendation: keep the next section's heading and picture out of this screen

64. **neighbour** — section.perspective-section.mo-wh section.perspective-section.mo-wh "Engineering with the whole produ"

   framed, 74px of section.expertise-section section.expertise-section "Depth where it matters.Range whe" shows

   Checker recommendation: keep the next section's heading and picture out of this screen

## Raw final warnings

The final gate records 14 warnings. Detailed local captures and raw reports are in the ignored `.taste-skill/` directory.
