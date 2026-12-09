---
name: Ilya Pyatikhatko Portfolio
description: Creative code and usable products in an experimental industrial world.
colors:
  graphite: "#101012"
  surface: "#18181b"
  raised: "#202025"
  silver: "#f0eff4"
  muted: "#a5a5b1"
  subtle: "#898994"
  line: "#303035"
  violet: "#b9a2ff"
  violet-ink: "#181222"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(58px, 6.5vw, 94px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(34px, 4vw, 58px)"
    fontWeight: 500
    lineHeight: 1.13
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 34px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.5
  notation:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "10px"
    lineHeight: 1.5
rounded:
  object: "3px"
  compact: "4px"
  control: "5px"
spacing:
  compact: "6px"
  small: "12px"
  medium: "24px"
  row: "34px"
  section-mobile: "72px"
components:
  button-primary:
    backgroundColor: "{colors.silver}"
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 19px"
  button-primary-hover:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.violet-ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.silver}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "12px 19px"
  navigation:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.muted}"
    height: "76px"
  tag:
    backgroundColor: "#1d1d22"
    textColor: "#bcbac8"
    rounded: "{rounded.object}"
    padding: "3px 8px"
  work-entry:
    textColor: "{colors.silver}"
    padding: "34px 0"
  ascii-assembly:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.violet}"
  layer-control:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.compact}"
    padding: "8px 12px"
---

# Design System: Ilya Pyatikhatko Portfolio

## Overview

**Creative North Star: "Phase / Shift"**

A modern Y2K and experimental industrial portfolio for a creative developer and product builder. Graphite fields, silver typography and precise violet signals frame expressive code without interrupting career reading. Manrope gives the work a human voice; monospaced notation makes structure visible.

The signature is a real projected ASCII assembly: interface, system and delivery become three inspectable layers. Motion connects destinations and states through browser snapshots. The primary invitation is “Start a collaboration”; supported career facts, confidentiality and real contact details remain authoritative.

**Key Characteristics:**
- Continuous graphite surfaces, silver type and controlled violet signals.
- Open work rows, compact controls and meaningful technical diagrams.
- Explorable ASCII geometry with readable, optional motion.

## Colors

### Primary

Violet marks selected layers, small indices, underlines, focus and action hover. Silver is the resting primary-action fill; Violet Ink keeps its hover label legible.

### Neutral

Graphite is the page ground. Surface and Raised distinguish interaction states. Silver carries headings and primary text; Muted carries supporting prose; Subtle carries compact metadata. Line divides regions. Frontmatter records the canonical CSS palette; specific tag surfaces remain component values.

**The Signal Rule.** Reserve violet for meaning and interaction; graphite and silver carry the page.

## Typography

Manrope is both display and reading family; JetBrains Mono carries ASCII, indices, dates and technical notation. Both use swap loading with family fallbacks. Display and headline tokens preserve fluid desktop expressions; the stylesheet supplies smaller-screen overrides. Hero display becomes wrappable on phones.

Work summaries stay around 64 characters wide. CV intros and detailed bullets allow roughly 70–72 characters, with generous reading line heights. Compact notation is supporting content, never the only way to understand an action.

**The Reading Rule.** Keep career prose in Manrope and reserve monospaced density for structure and metadata.

## Layout

Use shared edges in a centered container capped at 1280px, with fluid gutters of `clamp(22px, 5.5vw, 80px)`. Desktop composition uses adjacent text and object regions; sections use open rows, hairline rails and generous vertical rhythm. The hero occupies at least the viewport below the sticky header.

At 1100px columns and gaps compact. At 800px the hero and CV body stack, the CV sidebar disappears, gutters become 30px and major section spacing becomes 72px. At 600px gutters become 22px, work rows and supporting layouts stack, and navigation becomes a full-height disclosure. Header height drops from 76px to 68px at 800px. Keep anchor offsets clear of sticky navigation; achievement targets have an additional phone offset.

## Elevation & Depth

Depth comes from tonal separation, outlines, projected ASCII geometry and sticky stacking. There is no resting shadow vocabulary. The header remains a separate, stationary named snapshot while the viewport crossfades. The artwork has its own named snapshot; layer changes leave the rest of the root still.

**The Continuity Rule.** Use one 260ms snapshot transition for a destination or artwork update, with `cubic-bezier(.22, 1, .36, 1)` easing. Reduced motion removes snapshots and spatial animation while preserving the destination and state change.

## Shapes

Precise outlined rectangles with small corner radii form the controls and work objects. Use the frontmatter roles for object, compact and primary-control corners. Timeline markers are small outlined squares. Hairlines and open space organize sections; three-dimensional structure belongs to the authored ASCII assembly.

## Components

### Buttons and text links

The primary action uses silver on graphite, becoming violet with Violet Ink text on hover. Outline actions use a transparent ground, a subdued stroke and a Raised hover fill. Standard buttons have a 48px minimum height, a 12px icon gap and a restrained pressed scale. Navigation has a smaller contact variant. Focus is a 2px violet outline with 5px offset. “Start a collaboration” is the primary invitation. Text links retain clear labels, with small directional arrows.

### Navigation and destinations

The sticky wordmark and plain links use violet underlines for hover/current state and `aria-current` for the active route. The phone disclosure uses opacity and a short vertical movement; its toggle exposes expansion state. Open navigation locks body scrolling, makes main/footer inert and cycles keyboard focus inside the header. Escape closes it and restores toggle focus.

Route navigation uses the App Router view-transition adapter, keeping the snapshot open through React commit. Unsupported browsers and reduced-motion users use the native router. Same-document links update URL/history while preserving router state, dispatch hash changes and move the viewport instantly inside the snapshot; focus moves to the destination after completion, with a temporary focus target when required. Same-page history traversal restores saved scroll positions when available. Modified clicks, downloads, external URLs and new-tab targets keep browser behavior. Cross-route anchors remain routed destinations.

### ASCII assembly and controls

Three sampled slabs are projected with a depth buffer into a shaded character field. Interface, System and Delivery controls expose `aria-pressed`, select a highlighted layer, adjust separation and update a polite descriptive region. A separately labeled pause/play button controls rotation. The canvas is decorative inside one descriptively labeled image region; a static preformatted assembly remains until rendering succeeds.

Rotation runs only while visible, the document is active, playback is enabled and reduced motion is off. Resize and font readiness redraw the object. Reduced motion preserves a static assembly and working layer controls. Sidecar previews show static source geometry rather than simulating a canvas or claiming live controls.

### Work rows, tags and CV

Work is presented as open, hairline-separated entries with schematic links, metadata, a readable summary and passive technical tags. Schematics explain actual engineering concerns; they are not product screenshots. Tags have no interactive state. CV timeline progress follows reading position; reduced motion leaves its rail static. Keyword color and anchor-target tint aid reading. Print uses a light page, hides navigation/actions and preserves readable experience content.

## Do's and Don'ts

### Do:
- Do preserve shared edges, clear reading widths and visible violet focus.
- Do make ASCII and motion explain interface, system and delivery.
- Do preserve truthful career content, confidentiality, native link gestures and CV print access.
- Do keep the collaboration invitation primary and destinations keyboard reachable.

### Don't:
- Don't restore the previous corporate/editorial colors or font pairing.
- Don't substitute generic cards or fabricated product screenshots for supported work.
- Don't make animation necessary to understand the portfolio or reach a destination.
