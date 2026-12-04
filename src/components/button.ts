/** The contact form's Send button: the same size and hover as the header's buttons. */
export const button = {
  primary:
    'inline-flex items-center gap-1.5 rounded-full border border-ink bg-ink px-3.5 py-1.5 text-sm font-semibold text-surface transition-colors hover:border-accent hover:bg-accent',
}

/**
 * The small pill buttons of the sticky header (CV, GitHub, GitLab, Contact me): only the icon on
 * phones, a size smaller there to leave the page more room; the icon and the label from md. They
 * are exactly as tall as the round language and theme buttons next to them, and all look alike:
 * Contact me only stands out by its raspberry envelope, and on hover they turn raspberry like every
 * other round button on the page.
 */
const pill =
  'inline-flex size-7 shrink-0 items-center justify-center gap-1.5 rounded-full border text-sm font-semibold transition-colors sm:size-9 md:w-auto md:px-3.5'

export const headerButton = {
  secondary: `${pill} border-line bg-button text-ink hover:border-accent hover:text-accent`,
}

/**
 * The links at the bottom of a project card: round icon buttons, the site filled (a globe), the
 * code outlined (the GitHub mark). They turn raspberry on hover like the header's buttons, and
 * stay small, so the project is the first thing to read.
 */
const cardPill = 'grid size-9 place-items-center rounded-full border text-lg transition-colors'

export const cardButton = {
  primary: `${cardPill} border-ink bg-ink text-surface hover:border-accent hover:bg-accent`,
  secondary: `${cardPill} border-line bg-button text-ink hover:border-accent hover:text-accent`,
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
