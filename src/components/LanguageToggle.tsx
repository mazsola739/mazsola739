import { useLanguage, useStrings } from '../i18n/language.tsx'
import { headerButton, headerLabel } from './button.ts'

/**
 * EN ⇄ HU, a header button like the others. Its icon is the code of the other language in a
 * small frame; from lg the name of that language stands beside it.
 */
export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()
  const { label, name, switchTo } = useStrings().language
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
      <span
        aria-hidden="true"
        className="rounded-[0.25rem] border-[1.5px] border-current px-[0.2rem] py-px text-[0.55rem] leading-none font-extrabold tracking-wide sm:text-[0.6rem]"
      >
        {label}
      </span>
      <span className={headerLabel}>{name}</span>
    </button>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
