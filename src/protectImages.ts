/**
 * Makes saving the pictures a little harder: no "Save image as…" menu on a right click or a long
 * press, and no dragging a picture out to the desktop. Anyone determined can still get them (the
 * developer tools, a screenshot); this only stops the casual copy. Links and text keep their menu.
 */
export function protectImages() {
  const onImage = (event: Event) =>
    event.target instanceof HTMLImageElement || event.target instanceof SVGImageElement
  document.addEventListener('contextmenu', (event) => {
    if (onImage(event)) event.preventDefault()
  })
  document.addEventListener('dragstart', (event) => {
    if (onImage(event)) event.preventDefault()
  })
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
