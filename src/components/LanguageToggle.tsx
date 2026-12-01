import { useLanguage, useStrings } from '../i18n/language.tsx'

/**
 * EN ⇄ HU, next to the theme button and the same round shape. It shows the code of the other
 * language, and its name says, in that language, what it switches to.
 */
export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  const { label, switchTo } = useStrings().language
  const next = language === 'hu' ? 'en' : 'hu'

  return (
    <button
      type="button"
      className="grid size-7 cursor-pointer place-items-center rounded-full border border-line bg-button text-[0.65rem] font-bold tracking-wide text-ink transition-colors hover:border-accent hover:text-accent sm:size-9 sm:text-xs"
      onClick={() => setLanguage(next)}
      lang={next}
      aria-label={switchTo}
      title={switchTo}
    >
      {label}
    </button>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
