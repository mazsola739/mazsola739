import { useLanguage, useStrings } from '../i18n/language.tsx'
import { headerButton } from './button.ts'

/**
 * EN ⇄ HU, a header button like the others. On small screens it shows the code of the other
 * language; from lg it says, in that language, what it switches to.
 */
export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  const { label, switchTo } = useStrings().language
  const next = language === 'hu' ? 'en' : 'hu'

  return (
    <button
      type="button"
      className={headerButton}
      onClick={() => setLanguage(next)}
      lang={next}
      aria-label={switchTo}
      title={switchTo}
    >
      <span className="text-[0.65rem] font-bold tracking-wide sm:text-xs lg:hidden">{label}</span>
      <span className="hidden lg:inline">{switchTo}</span>
    </button>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
