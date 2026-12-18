import { isBrowser, noop } from './env.js'

export type Cleanup = () => void

export interface AutoInitOptions {
  /** Elements to initialize, for example `[data-reveal]`. */
  selector: string
  /** Initialize one element. Return a cleanup to run when it is removed or on destroy. */
  init: (element: Element) => Cleanup | void
  /** Where to look. Defaults to `document`. */
  root?: ParentNode
  /**
   * Watch `root` for elements added or removed later (AJAX content, framework
   * swaps, drawers). Defaults to true.
   */
  observe?: boolean
}

export interface AutoInitController {
  /** Initialize matching elements that are not initialized yet. */
  refresh: () => void
  /** Run every cleanup and stop watching. */
  destroy: () => void
}

/**
 * Initialize every element matching `selector` exactly once, pick up elements
 * added later, and clean up elements that leave the DOM.
 *
 * Safe to call without a DOM: it returns an inert controller.
 */
export const autoInit = ({
  selector,
  init,
  root,
  observe = true,
}: AutoInitOptions): AutoInitController => {
  if (!isBrowser()) return { refresh: noop, destroy: noop }

  const scope: ParentNode = root ?? document
  const cleanups = new Map<Element, Cleanup>()

  let destroyed = false
  const initOne = (element: Element) => {
    if (destroyed || cleanups.has(element) || !scope.contains(element)) return
    cleanups.set(element, init(element) ?? noop)
  }

  const destroyOne = (element: Element) => {
    const cleanup = cleanups.get(element)
    if (!cleanup) return
    cleanups.delete(element)
    cleanup()
  }

  const added = (node: Node) => {
    if (node.nodeType !== 1) return
    const element = node as Element
    if (element.matches(selector)) initOne(element)
    element.querySelectorAll(selector).forEach(initOne)
  }

  const refresh = () => scope.querySelectorAll(selector).forEach(initOne)

  let observer: MutationObserver | null = null

  if (observe && typeof MutationObserver === 'function') {
    observer = new MutationObserver(mutations => {
      if (mutations.some(m => m.removedNodes.length)) {
        for (const element of cleanups.keys()) {
          if (!scope.contains(element)) destroyOne(element)
        }
      }
      for (const mutation of mutations) mutation.addedNodes.forEach(added)
    })
    observer.observe(scope, { childList: true, subtree: true })
  }

  refresh()

  return {
    refresh,
    destroy: () => {
      destroyed = true
      observer?.disconnect()
      observer = null
      for (const element of cleanups.keys()) destroyOne(element)
    },
  }
}
