import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import { en, type Strings } from './en.ts'
import { hu } from './hu.ts'

export type Language = 'en' | 'hu'

/** localStorage key of the visitor's choice; index.html reads the same key before the first paint. */
const STORAGE_KEY = 'lang'

const STRINGS: Record<Language, Strings> = { en, hu }

/**
 * index.html has already set <html lang> from the saved choice, or from the browser's language
 * on the first visit (Hungarian for hu, English for everything else).
 */
const readLanguage = (): Language => (document.documentElement.lang === 'hu' ? 'hu' : 'en')

type LanguageContext = { language: Language; setLanguage: (language: Language) => void }

const Context = createContext<LanguageContext>({ language: 'en', setLanguage: () => {} })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setState] = useState<Language>(readLanguage)

  useEffect(() => {
    document.documentElement.lang = language
    document.title = STRINGS[language].pageTitle
  }, [language])

  /** Only a choice of the visitor's is remembered; until then the browser's language decides. */
  const setLanguage = (next: Language) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Private mode or blocked storage: the switch still works for this visit.
    }
    setState(next)
  }

  return <Context value={{ language, setLanguage }}>{children}</Context>
}

/** The visitor's language and the switch to change it. */
export const useLanguage = () => useContext(Context)

/** The page's texts in the visitor's language. */
export const useStrings = (): Strings => STRINGS[useLanguage().language]

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
