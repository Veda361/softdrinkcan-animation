# Phase 2.9 — Known Limitations & Deployment Readiness Checklist

## Known Limitations

1. **Live Browser QA Blocked**: Automated Chrome DevTools validation (`DevToolsActivePort`) and desktop/mobile screenshots could not be captured on this headless host. Production deployment sign-off requires running live browser QA first.
2. **ESLint Not Configured**: `eslint` is not installed in `devDependencies`.
3. **Reference Images in `public/soft-can/`**: The 12 original reference `.jpeg` images remain in `public/soft-can/` and should be removed or moved out of `public/` before final production deployment if not intended to be publicly served.

## Deployment Readiness Checklist

- [x] `npx tsc --noEmit` passes with zero errors.
- [x] `npm run build` succeeds cleanly.
- [x] Zero `console.*` statements in `src/`.
- [x] Shared master GLB (`313.5 KB`) and external WebP textures (`~870.9 KB` initial payload) verified.
- [x] Branded preloader with real `DefaultLoadingManager` progress, stall timeout, and retry recovery.
- [x] WebGL unavailable fallback, `webglcontextlost`/`restored` handling, and `CanvasErrorBoundary`.
- [x] `prefers-reduced-motion: reduce` and keyboard `:focus-visible` support.
- [ ] **Pending**: Live desktop & mobile browser QA (5 flavours, 6 hotspots, 360° drag, Pull Tab, ScrollTrigger, FPS, and console check).
- [ ] **Pending**: Configure ESLint (`npm i -D eslint eslint-config-next`) if CI linting is required.
- [ ] **Pending**: Remove/relocate `public/soft-can/` reference images prior to CDN deployment.

