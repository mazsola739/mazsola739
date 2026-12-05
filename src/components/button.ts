/** The contact form's Send button: the same size and hover as the header's buttons. */
export const button = {
  primary:
    'inline-flex items-center gap-1.5 rounded-full border border-ink bg-ink px-3.5 py-1.5 text-sm font-semibold text-surface transition-colors hover:border-accent hover:bg-accent',
}

/**
 * The six buttons of the sticky header (CV, GitHub, GitLab, Contact me, language, theme). On phones
 * and tablets they are all the same small circle with only an icon, a size smaller on phones to
 * leave the page more room. From lg there is room for words: then they are pills of one width,
 * each with its label (wrap the label in `headerLabel`). Night-blue icons, raspberry on hover like
 * every other round button on the page.
 */
export const headerButton =
  'inline-flex size-7 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-button text-[0.95rem] font-semibold text-ink transition-colors hover:border-accent hover:text-accent sm:size-9 lg:w-28 lg:text-sm'

/** A header button's label: read out by screen readers everywhere, shown from lg. */
export const headerLabel = 'sr-only lg:not-sr-only'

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
