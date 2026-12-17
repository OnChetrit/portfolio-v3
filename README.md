# On Chetrit

A frontend developer portfolio built with React, TypeScript and Vite. GSAP animates the menu, record artwork, project reveals and footer. Reduced motion skips these effects. The menu supports Escape and restores focus when dismissed.

Side A presents the three projects as record sleeves. Select a cover with the arrow controls, keyboard or a swipe. Activate the center cover for a screenshot. [Cover.tsx](src/Cover.tsx) contains the original SVG artwork.

Side B pairs four interests with small interactions. Guitar notes are synthesized in the browser using the Web Audio API only after a string is activated. The snooker and fishing scenes use SVG and CSS. Edit these scenes and the riddle in [src/SideB.tsx](src/SideB.tsx).

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Edit the project entries, role and contact details in [src/content.ts](src/content.ts). The introduction is in [src/App.tsx](src/App.tsx). The optimized WebP files in public come from On’s earlier portfolios. Fonts are served locally.

## Verification

```sh
npm run lint
npm run build
npm test
```

Tests run against the production build using installed Google Chrome locally. GitHub Actions installs Chromium for CI. The suite checks keyboard navigation, responsive layouts, project images and contact links. Use `npm run preview` to inspect the build.

## Hosting

The build uses relative paths. Serve the contents of `dist/` from a static host at the domain root or a project subdirectory.
