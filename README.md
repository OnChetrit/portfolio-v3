# On Chetrit

A frontend developer portfolio built with React, TypeScript and Vite. The portrait reveals a band of color on pointer movement. GSAP ScrollTrigger controls the portrait, typography, project reveals and footer in src/motion.ts. Native scrolling and anchor navigation remain enabled. Reduced motion skips the scroll timeline and sticky intro.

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
