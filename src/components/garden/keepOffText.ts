import { useEffect } from 'react'

/** How much of a flower's or butterfly's box is see-through around the drawing (px). */
const AIR = 4

/** The boxes of every line of text: the letters themselves, not the empty width of their block. */
function textBoxes(root: Element): DOMRect[] {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  const boxes: DOMRect[] = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue
    range.selectNodeContents(node)
    boxes.push(...range.getClientRects())
  }
  return boxes
}

/** Hides every flower and resting butterfly that sits on text, and shows the rest. */
function hideOnText() {
  const main = document.querySelector('#main')
  if (!main) return
  const text = textBoxes(main)
  for (const element of document.querySelectorAll<HTMLElement>('[data-garden]')) {
    // A butterfly in the air may cross anything.
    if (element.dataset.resting === 'false') continue
    const box = element.getBoundingClientRect()
    const covers = text.some(
      (line) =>
        box.left + AIR < line.right &&
        box.right - AIR > line.left &&
        box.top + AIR < line.bottom &&
        box.bottom - AIR > line.top,
    )
    element.style.visibility = covers ? 'hidden' : ''
  }
}

/**
 * Keeps the garden off the text: checks again whenever the page changes (another language or tier,
 * a butterfly landing, a new window size) or scrolls (some headings stick while the rest moves).
 * Images may still have visitors.
 */
export function useKeepOffText() {
  useEffect(() => {
    let timer = 0
    const check = () => {
      clearTimeout(timer)
      timer = window.setTimeout(hideOnText, 120)
    }
    const mutations = new MutationObserver(check)
    mutations.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributeFilter: ['data-resting'],
    })
    const resizes = new ResizeObserver(check)
    resizes.observe(document.body)
    addEventListener('scroll', check, { passive: true })
    document.fonts.ready.then(check)
    return () => {
      clearTimeout(timer)
      mutations.disconnect()
      resizes.disconnect()
      removeEventListener('scroll', check)
    }
  }, [])
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
