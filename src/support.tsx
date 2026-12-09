import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import { LanguageProvider } from './i18n/language.tsx'
import { protectImages } from './protectImages.ts'
import SupportApp from './SupportApp.tsx'

/** The support page (support/index.html): the same look, languages and themes as the portfolio. */
const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element in support/index.html')

protectImages()

createRoot(root).render(
  <StrictMode>
    <LanguageProvider title={(strings) => strings.support.pageTitle}>
      <SupportApp />
    </LanguageProvider>
  </StrictMode>,
)

/*!
 * Rika's portfolio: https://github.com/mazsola739/mazsola739
 * SPDX-FileCopyrightText: 2026 R. Rika
 * SPDX-License-Identifier: MIT
 */
