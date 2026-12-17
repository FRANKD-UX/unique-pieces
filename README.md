# Unique Pieces

Unique Pieces SA (PTY) LTD, by Kamo Wynter, makes handmade custom rugs and wall art. This 100 Websites Challenge portfolio concept gives customers a place to see real work, understand indicative pricing and open a ready-to-send WhatsApp enquiry. It is a static React, TypeScript and Vite site. Orders and payment arrangements happen with the maker.

## Run locally

The project is in `~/RiderProjects/unique-pieces`. Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:5173/unique-pieces/ for development. To review the production build, run:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open http://127.0.0.1:4173/unique-pieces/. Vite builds `dist/` with the `/unique-pieces/` base configured in `vite.config.ts`. The [Pages workflow](.github/workflows/pages.yml) runs lint, type checking and a production build on pushes to `main`, then publishes `dist/` to [GitHub Pages](https://frankd-ux.github.io/unique-pieces/).

## Design and functionality

The approved North Star (`design/north-star.png` in the local project) sets the composition and palette. Charcoal grain and warm cream give the photography room, hot pink echoes the CHLOE rug, and yellow marks actions and details. Oversized slanted Manrope type, painted strokes, a staggered photo strip and tight texture crops carry the editorial treatment into responsive HTML and CSS. On narrow screens the hero stacks and the collection remains swipeable.

The chromatic refinement adds a seven-colour yarn-inspired palette to the hero lettering and selected words throughout the page. Keeping body copy cream makes the colour interruptions intentional rather than overwhelming. The hero is an independently layered composition: the existing CHLOE artwork in the foreground, with playful flower and abstract wave concepts behind it. The isolated materials still life introduces Custom Studio without distracting from the pricing and estimator, and the closing section repeats the two silhouettes to connect the page visually. The images use responsive positioning, preserved alpha and reduced-motion-aware parallax rather than circular masks or enlarged low-resolution crops.

- The collection contains eight authentic photos and reel covers, including a rug photographed on location and a portrait in progress. The lightbox supports arrow keys and Escape and returns focus to the opening thumbnail.
- The Custom Studio provides a free-form colour workspace instead of a literal rug mock-up: an interactive hue/saturation/brightness spectrum, keyboard-accessible controls, exact HEX entry, quick shades, optional name lettering and background colours, and a removable palette of up to twelve additional shades. The colours are inspiration, not a yarn inventory. All designs can request any shape, heart, oval, rectangle or custom shape with a description or reference image. Unique Pieces confirms material, shape and colour availability.
- Each pricing row opens the Studio with the matching size and applies the required colour count for small rugs. The calculator uses integer cents for the reference total, 50% deposit and balance, formatted for South Africa. Bespoke and unlisted choices ask for a quote.
- The form builds an encoded WhatsApp text draft for +27 68 184 2755 including the shade HEX values and custom-shape details. Optional JPG, PNG, GIF or WebP reference images (up to 10 MB) are previewed locally only and never uploaded. Where the browser supports file sharing, customers can open their device share menu and choose WhatsApp and Unique Pieces; otherwise they attach their reference in the chat. A click-to-chat URL cannot automatically attach the file. The customer reviews and sends their enquiry. The site has no backend, accounts, tracking, payment form or client-side data persistence.
- The mobile navigation supports Escape and visible focus. The site includes a skip link, labelled controls, live estimate announcements, descriptive image alternatives and reduced-motion support.

## Asset provenance

The original reference files remain in `design/` and `assets/` in the local project. Frank confirmed permission for the supplied business photographs. The local source manifest (`assets/originals/sources.json`) and contact sheet retain the Instagram identifiers. The GitHub repository includes the production WebP assets. The supplied images are post previews and reel covers. Some making imagery is limited by the source resolution.

| Production assets in `public/media/` | Source and treatment |
| --- | --- |
| `logo.webp`, `unique-pieces-mark.webp` | Original artwork extracted from `design/logo-reference.webp`. Cropped to the artwork, isolated as cream with an alpha mask and resized for the favicon. |
| `chloe-640.webp`, `chloe-1246.webp` | Cropped and compressed from the supplied image-assisted CHLOE cutout, with transparency preserved for hero use. The local `assets/hero/PROVENANCE.md` records the cutout’s origin. |
| `heart-on-location`, `chloe-photo`, `blue-logo`, `corporate`, `refentse`, `portrait-in-progress`, `portrait`, `akhisu` | Authentic originals 02, 03, 04, 06, 11, 12, 16 and 19, converted to WebP in native and 240 px sizes. Photo 03 in the collection records the real rug. |
| `trimming.webp`, `making.webp`, `kamo.webp` | Reel covers 13 and 18, and photo 05. The making and founder images are cropped to keep focus on the work and maker. |
| `studio-yarn-detail.webp`, `hero-rug-detail.webp`, `yellow-detail.webp`, `pink-detail.webp`, `cream-detail.webp` | Texture crops from authentic images 16, 06, 11, 03 and 06. |
| `art-flower.webp`, `art-wave.webp`, `art-studio.webp` | Original AI-generated decorative illustrations (transparent WebP). Prompts depict a cream-and-yellow tufted smiley flower, an organic multicoloured wave rug, and a still life of yarn, tufting cloth and a tufting tool. These are design inspiration, not verified Unique Pieces commissions or photographs of Kamo's own tools. They are deliberately excluded from the authentic collection. |
| `charcoal.webp` | Procedural dark grain with softened tonal contrast. |

## Verification

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Lint, type checking and the production build pass. Fifteen Playwright tests cover the built site under `/unique-pieces/` in Chromium, including page bounds, image loading and browser errors at 360, 390, 768, 1024, 1440 and 1920 px. They also cover mobile navigation and touch targets, gallery keyboard controls and focus, all five price tiers and pricing shortcuts, deposit arithmetic, bespoke quotes, custom shapes, precise colour selection, palette removal, local reference images and a mocked native file-sharing path, slow image responses and WhatsApp draft encoding.

The WhatsApp tests intercept the outbound destination and verify the draft URL. They do not send a message. Browser verification covers Chromium. Customers confirm current prices, portrait dimensions, availability, lead times and delivery terms with Unique Pieces. A real-device WhatsApp handoff check is pending.
