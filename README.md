# @samline/internal

Shared DOM helpers bundled into @samline packages at build time: auto-init, `data-*` attribute readers, element targets and reduced-motion detection.

This is a building block for maintainers of @samline packages, not an end-user API. Consumers never install it: each package lists it as a devDependency and inlines it (`noExternal`), so published packages stay dependency-free. Semver still applies, so a package can upgrade on its own schedule.

## Table of contents

- [Installation](#installation)
- [API at a glance](#api-at-a-glance)
- [Example](#example)
- [Changelog](#changelog)
- [License](#license)

## Installation

```sh
pnpm add -D @samline/internal
```

In `tsup.config.ts`, bundle it and inline its types:

```ts
const noExternal = [/^@samline\//]

export default defineConfig({
  // ...
  noExternal,
  dts: { resolve: noExternal },
})
```

## API at a glance

| Export                                                                  | Purpose                                                                                                                                                                                                     |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isBrowser`, `noop`                                                     | Guard DOM work so calls are no-ops without a DOM.                                                                                                                                                           |
| `resolveElements(target, root?)`                                        | Element (including same-origin frames), selector, `NodeList` or array to an element array. `ElementTarget` is its type.                                                                                     |
| `readBoolean`, `readEnum`, `readNumber`, `readNumberPair`, `readString` | Typed `data-*` readers: `(element, attributeName, fallback)`; an absent or invalid value returns the fallback.                                                                                              |
| `mediaQuery(query)`                                                     | Return a `MediaQueryList` or `null` without browser support.                                                                                                                                                |
| `REDUCED_MOTION_QUERY`, `prefersReducedMotion`, `onReducedMotionChange` | `prefers-reduced-motion` state and changes.                                                                                                                                                                 |
| `autoInit({ selector, init, root?, observe? })`                         | Run `init` once per matching element, including ones added later, and its returned cleanup when the element leaves the observed root; returns `{ refresh, destroy }`. Inert without a DOM or after destroy. |

## Example

```ts
import { autoInit, prefersReducedMotion, readNumber } from '@samline/internal'

export const autoFade = () =>
  autoInit({
    selector: '[data-fade]',
    init: element => {
      const duration = prefersReducedMotion() ? 0 : readNumber(element, 'data-fade-duration', 300)
      const animation = element.animate([{ opacity: 0 }, { opacity: 1 }], duration)
      return () => animation.cancel()
    },
  })
```

## Changelog

Read [CHANGELOG.md](CHANGELOG.md).

## License

MIT. See [LICENSE.md](LICENSE.md).
