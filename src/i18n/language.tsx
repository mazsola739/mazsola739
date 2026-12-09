import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import { en, type Strings } from './en.ts'
import { hu } from './hu.ts'

export type Language = 'en' | 'hu'

const STRINGS: Record<Language, Strings> = { en, hu }

/**
 * For now every visit starts in English: the Hungarian texts are still being reviewed. The choice
 * is not saved, and the browser's language does not pick it either.
 */
const START_LANGUAGE: Language = 'en'

type LanguageContext = { language: Language; setLanguage: (language: Language) => void }

const Context = createContext<LanguageContext>({ language: 'en', setLanguage: () => {} })

/** `title` picks the page's <title> from the texts: the portfolio's by default. */
export function LanguageProvider({
  children,
  title = (strings) => strings.pageTitle,
}: {
  children: ReactNode
  title?: (strings: Strings) => string
}) {
  const [language, setLanguage] = useState<Language>(START_LANGUAGE)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = title(STRINGS[language])
  }, [language, title])

  return <Context value={{ language, setLanguage }}>{children}</Context>
}

/** The visitor's language and the switch to change it. */
export const useLanguage = () => useContext(Context)

/** The page's texts in the visitor's language. */
export const useStrings = (): Strings => STRINGS[useLanguage().language]

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
