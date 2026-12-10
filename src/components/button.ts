/** The contact form's Send button: the same size and hover as the header's buttons. */
export const button = {
  primary:
    'inline-flex items-center gap-1.5 rounded-full border border-ink bg-ink px-3.5 py-1.5 text-sm font-semibold text-surface transition-colors hover:border-accent hover:bg-accent',
}

/**
 * The buttons of the sticky header (CV, GitHub, GitLab, Contact me, language, theme, and the
 * support page's sections): the same small circle with only an icon on every screen, a size
 * smaller on phones to leave the page more room. Words on all of them were too much for the eye; the label is kept for screen readers (wrap it
 * in `headerLabel`) and the title shows it on hover. Night-blue icons, raspberry on hover like
 * every other round button on the page.
 */
export const headerButton =
  'inline-flex size-7 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-button text-[0.95rem] font-semibold text-ink transition-colors hover:border-accent hover:text-accent sm:size-9'

/** A header button's label: read out by screen readers, not shown. */
export const headerLabel = 'sr-only'

/**
 * The links at the bottom of a project card: round icon buttons, the site filled (a globe), the
 * code outlined (the GitHub mark). They turn raspberry on hover like the header's buttons, and
 * stay small, so the project is the first thing to read.
 */
const cardPill = 'grid size-9 place-items-center rounded-full border text-lg transition-colors'

/**
 * The links on a project card's screenshot, in the timeline's colour at the card (--band-a, set
 * by Projects), both with a thin outline in the colour itself: the site filled with a pastel of
 * it, the code white; a night-blue icon on both, the same in both themes, as they sit on
 * the picture. On hover the deep raspberry of the light theme in both, as the dark theme's pale
 * pink would fade into the pastel.
 */
const cardLinkBase =
  'grid size-9 place-items-center rounded-full border text-[0.95rem] text-[#2a2463] shadow-md transition-colors hover:border-[#c8215e] hover:text-[#c8215e]'

export const cardLink = {
  primary: `${cardLinkBase} border-(--band-a,var(--color-sky)) bg-[color-mix(in_oklab,var(--band-a,var(--color-sky))_40%,white)]`,
  secondary: `${cardLinkBase} border-(--band-a,var(--color-sky)) bg-white`,
}

export const cardButton = {
  primary: `${cardPill} border-ink bg-ink text-surface hover:border-accent hover:bg-accent`,
  secondary: `${cardPill} border-line bg-button text-ink hover:border-accent hover:text-accent`,
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
