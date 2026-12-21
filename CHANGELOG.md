# Changelog

All notable changes to this package. Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [semver](https://semver.org/).

## [1.1.1] - 2026-12-21

### Fixed

- Resolve CommonJS imports to CommonJS declarations in TypeScript node16 and node18 modes.

## [1.1.0] - 2026-12-18

### Added

- `mediaQuery(query)` returns a media query list or `null` where unavailable.

### Fixed

- Clean up elements leaving the observed root, ignore transient additions and keep destroyed controllers inert.
- Resolve same-origin iframe elements passed directly or inside a collection.

## [1.0.0] - 2026-11-14

### Added

- First public release. The helpers were private inside the `samline/utils` monorepo and aliased by source path; they now ship as ESM, CommonJS and declarations so standalone @samline repositories can bundle them (`noExternal`).
- `isBrowser`, `noop`, `resolveElements`, `readBoolean`, `readEnum`, `readNumber`, `readNumberPair`, `readString`, `REDUCED_MOTION_QUERY`, `prefersReducedMotion`, `onReducedMotionChange` and `autoInit`.
