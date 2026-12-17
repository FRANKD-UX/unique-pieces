# Unique Pieces — Handmade Custom Rugs & Wall Art

**100 Websites Challenge · Completed portfolio project**

[Live website](https://frankd-ux.github.io/unique-pieces/) · [Custom Studio](https://frankd-ux.github.io/unique-pieces/#rug-builder)

Unique Pieces SA (PTY) LTD, by Kamo Wynter, makes handmade custom rugs and wall art. This project transforms a social-media-first business into a dedicated digital showcase and enquiry experience. It lets customers explore real work, understand indicative pricing, express their own creative ideas and initiate a structured WhatsApp conversation with the maker.

The site is a front-end portfolio concept, not an online checkout system. Unique Pieces confirms each commission, material availability, lead time, final price and payment arrangements directly with the customer.

## 1. Project brief and design objective

Unlike a business that sells fixed inventory, a custom rug studio sells the ability to turn an idea into a handmade object. Visitors need to see evidence of the maker's skills, understand the ordering process and communicate what makes their request unique.

The objective was therefore to balance three needs:

- **Brand expression:** make an immediate visual impact and convey the playful, tactile personality of handmade rugs.
- **Customer confidence:** showcase authentic examples of names, logos, portraits and other custom designs; make the process and indicative prices easy to understand.
- **Conversion:** remove unnecessary barriers between being inspired and contacting the maker through WhatsApp.

The project was scoped as a responsive, static website. It requires no account registration, database, payment gateway or order-management backend. This reflects the conversational nature of custom commissions, rather than imposing an e-commerce process that was not needed for this brief.

## 2. The design North Star

The approved North Star (retained locally as `design/north-star.png`) established a dark, tactile editorial direction: oversized typography, rich yarn colours, generous product photography and an expressive, asymmetrical composition.

The site avoids the familiar grid of a generic online shop. Rugs have organic silhouettes, contrasting textures and bold graphic identities, so the website treats each piece as a creative work rather than an interchangeable catalogue item.

### Colour strategy: controlled chromatic disruption

The dark backdrop allows saturated yarn colours to stand out. The main headline, **Handmade. Custom. One of a Kind.**, uses different colours across individual letters, turning the typography into a visual expression of the product itself. Elsewhere, selected words receive deliberate colour accents while ordinary body copy remains warm cream.

| Colour | HEX | Design rationale |
| --- | --- | --- |
| Charcoal | `#1C1C1C` | A neutral, textured canvas that recalls the backing and fabric of a rug and allows colourful artwork to stand out. |
| Warm cream | `#F5EFE3` | Primary reading colour and button surface; softer than pure white and visually connected to natural yarn. |
| Hot pink | `#EC006B` | Signature accent drawn from the CHLOE heart rug; used for painted strokes and strong moments of emphasis. |
| Yarn pink | `#FF478B` | Brighter text accent to carry the signature pink into editorial copy on the dark background. |
| Orange | `#FF9250` | Adds a warm, energetic transition in the rainbow typography. |
| Yellow | `#F5C84B` / `#F8D44D` | Highlights actions, keyboard focus and selected words; connects with playful flower imagery. |
| Lime | `#A9DB65` | Introduces a fresh contrasting shade within the hero lettering. |
| Sky blue | `#58C9E8` | Balances warm colours and draws attention to selected links and phrases. |
| Lilac | `#B59AF4` | Supports the expressive palette without competing with the dominant pink. |

These are presentation colours, not a claim about the maker's available yarn inventory. The Colour Studio offers a separate, unrestricted digital colour-selection tool.

### Typography and composition

Manrope Variable provides a strong, modern sans-serif foundation. The hero uses oversized, slanted lettering and a painted underline to suggest handmade movement without making ordinary text difficult to read. Section headings remain bold and concise; cream body copy maintains a consistent reading experience.

The hero is an independently layered composition. The existing CHLOE artwork is the foreground anchor, supported by decorative flower and abstract wave concepts. Transparent silhouettes, responsive positioning, shadows and reduced-motion-aware parallax give the artwork depth without relying on oversized circular crops or disguising lower-resolution references.

The Custom Studio uses an isolated materials still life to introduce the craft. Repeating the flower and wave silhouettes in the closing section creates visual continuity. On smaller screens, the hero stacks, the gallery remains swipeable and the form adapts to a single column.

## 3. Experience design

| Section | Purpose |
| --- | --- |
| Hero | Establish a distinctive identity, communicate the offering and lead customers to the collection or Studio. |
| The Collection | Build trust through eight authentic photos and reel covers, with a keyboard-accessible gallery and enlarged lightbox. |
| Custom Studio & Pricing | Guide the customer from a creative idea to practical size, colour, shape and indicative cost decisions. |
| From Yarn to Art | Highlight the craft through process photography and texture details. |
| How to Order | Explain the enquiry, design approval, deposit, production and delivery process. |
| Meet the Maker & closing | Humanise the business and offer a clear WhatsApp contact path. |

The customer journey is intentionally simple: discover the work, develop an idea, estimate the cost and contact the artist. Navigation supports direct access to key sections.

## 4. Design iterations and decisions

| Challenge | Refinement | Why |
| --- | --- | --- |
| Hero artwork felt unfinished. | Reworked the transparent layered rug composition and supporting decorative assets. | The first impression should feel like a considered brand campaign rather than a collection of disconnected images. |
| Cream-only typography lacked the energy of the products. | Introduced multicoloured hero lettering and selective colour interruptions elsewhere. | Colour is part of the brand's identity, but limiting it in body copy preserves hierarchy and readability. |
| A generic live rug preview could imply a finished design that the maker had not approved. | Replaced the preview with an interactive Colour Studio. | A precise palette is a useful creative brief; a simplified rug simulation could set misleading expectations. |
| Fixed heart, oval and rectangle options were too restrictive. | Added Any shape and Custom, with a description for custom shapes. | Handmade commissions should accommodate unusual silhouettes and ideas beyond standard templates. |
| A website image picker could not carry an attachment automatically into a standard WhatsApp click-to-chat URL. | Removed the upload field, local preview and sharing controls; customers attach images directly in WhatsApp. | Avoids a misleading promise, duplicate steps and the need to host or store customer images. |

The final experience prioritises creative freedom and clear communication rather than trying to automate the artist's design approval.

## 5. Core functionality

### Custom Studio and Colour Studio

- Design categories: name/text, logo, character/artwork, self portrait and other/bespoke.
- Any shape, heart, oval, rectangle or custom shape; custom requests require a description.
- Interactive hue, saturation and brightness selection, with a draggable colour spectrum and keyboard-accessible range controls.
- Exact six-digit HEX colour entry, twelve quick presets, optional independent lettering and background colours for name designs, and up to twelve additional removable shades.
- Separate colour-count selection for pricing and a free-text colour field for preferences.
- Responsive layout and clearly labelled controls.

Selected digital colours are a guide. The maker confirms the closest available yarn and whether the requested shape or design is possible.

### Pricing and enquiry

Indicative prices are maintained in `src/content.ts` using integer cents. The calculator formats amounts for South Africa and provides the total, 50% deposit and remaining balance. The displayed pricing rows act as shortcuts into the Studio.

| Category | Dimensions | Indicative total |
| --- | --- | ---: |
| Small (3 colours) | 50 × 60 cm | R1,150 |
| Small (4+ colours) | 50 × 60 cm | R1,800 |
| Medium | 70 × 80 cm | R2,800 |
| Large | 100 × 110 cm | R3,800 |
| Self portrait | Confirm dimensions | R4,800 |

Unlisted combinations and bespoke requests receive a request-for-quote outcome rather than an invented price. Sizes, colour counts and prices are subject to the maker's confirmation.

A validated form generates a URL-encoded WhatsApp draft containing the design category, idea, size, colour count, applicable shape description, selected HEX colours, indicative pricing and additional notes. The customer reviews the message and attaches any reference images directly within WhatsApp before sending.

The site does not upload files, process payments, store orders or send WhatsApp messages automatically.

## 6. Technical architecture

| Technology | Role |
| --- | --- |
| React 19 | Component-based interface and form state. |
| TypeScript | Typed colour, pricing and interaction logic. |
| Vite 7 | Development server and static production build. |
| CSS | Responsive layout, typography, texture, colour and motion. |
| Playwright | Browser regression and interaction testing. |
| GitHub Actions & Pages | Automated build validation and static deployment. |

Key source files:

- `src/main.tsx` — page composition, navigation, hero typography and responsive interactions.
- `src/Gallery.tsx` — collection navigation and photo lightbox.
- `src/Studio.tsx` — design preferences, pricing selection, validation and WhatsApp draft generation.
- `src/ColourStudio.tsx` — HSV/HEX conversion, colour spectrum, presets and palette controls.
- `src/content.ts` — business links, media references, collection metadata, pricing and estimate rules.
- `src/styles.css` — shared design system, adaptive layouts and reduced-motion styles.
- `public/media/` — production WebP imagery and branding.
- `tests/site.spec.ts` — Playwright regression suite.
- `.github/workflows/pages.yml` — GitHub Pages deployment pipeline.

The implementation uses static assets and client-side state. Separating content, visual components and pricing logic makes it easier to update business details without redesigning the site. There are no backend services, accounts, tracking scripts, payment forms or client-side data persistence in the current implementation.

## 7. Run locally and deploy

Use Node.js 20.19+ or 22.12+ and npm.

```sh
git clone https://github.com/FRANKD-UX/unique-pieces.git
cd unique-pieces
npm ci
npm run dev
```

Open http://localhost:5173/unique-pieces/ for development. To review the production build:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open http://127.0.0.1:4173/unique-pieces/. Vite builds `dist/` with the `/unique-pieces/` base configured in `vite.config.ts`. The [Pages workflow](.github/workflows/pages.yml) runs lint, type checking and a production build on pushes to `main`, then publishes `dist/` to [GitHub Pages](https://frankd-ux.github.io/unique-pieces/). The browser test suite is run separately.

## 8. Asset provenance and responsible use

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

## 9. Quality assurance and accessibility

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Final implementation verification (17 December 2026):

| Check | Result |
| --- | --- |
| ESLint | Passed |
| TypeScript | Passed |
| Vite production build | Passed |
| Playwright regression suite | 15/15 passed in Chromium |
| Responsive bounds, image loading and browser errors | Passed at 360, 390, 768, 1024, 1440 and 1920 px |
| GitHub Pages | Deployed successfully; final simplified Custom Studio verified live |

The suite checks keyboard gallery navigation and focus restoration, mobile navigation and touch targets, all five price tiers and pricing shortcuts, deposit arithmetic, bespoke quotes, arbitrary HEX colours, colour role selection, palette removal, custom-shape validation, the upload-free enquiry flow, slow image responses and WhatsApp draft encoding.

Accessibility considerations include a skip link, visible focus indicators, labelled inputs, keyboard alternatives to the visual colour spectrum, alternative text, live estimate announcements and support for reduced-motion preferences. These are implemented and covered in part by the tests; this is not a claim of full WCAG certification.

## 10. Project outcome and scope boundaries

The final build delivers a distinctive portfolio site with an interactive creative brief and a practical enquiry journey. The design rationale is inseparable from the business model: the brand uses colour to express individuality, authentic work to establish trust, and flexible controls to support the artist's consultation process.

The project is complete within its agreed front-end scope. Final design approval, current pricing, availability, delivery, order fulfilment and payment remain the maker's responsibility. The WhatsApp tests intercept the destination to validate the draft URL without sending a message. A physical-device WhatsApp handoff check and independent cross-browser testing remain outside the verified test coverage. No conversion uplift or business performance metrics have been measured.
