import { profile } from '../data/profile.ts'
import type { Strings } from './en.ts'

/** The page's own texts in Hungarian; the projects' texts are in data/projects.hu.ts. */
export const hu: Strings = {
  pageTitle: `${profile.name} – Portfólió`,
  skipToContent: 'Ugrás a tartalomra',
  profile: {
    role: 'Full-stack fejlesztő',
    roleNote: 'AI-támogatással',
    definitions: [
      'Fejlesztő, aki 2020 óta kódol: egy homokozóban megírt első „Hello, world!”-től a full-stack appokig.',
      'Valaki, akinek Claude a mindennapi programozótársa (a GitHub Copilot és a ChatGPT is be-besegít).',
    ],
    seeAlso: 'unikornis',
  },
  hero: { alsoCalled: 'Becenév: ', noun: 'főnév', seeAlso: 'Lásd még:' },
  header: { cvTitle: 'Az önéletrajzom', cvLabel: 'CV' },
  language: { label: 'EN', switchTo: 'In English' },
  theme: { switchTo: (next) => (next === 'dark' ? 'Váltás sötét módra' : 'Váltás világos módra') },
  projects: {
    title: 'Projektek',
    // After a number, Hungarian nouns stay singular: 1 projekt, 5 projekt.
    count: (n) => `${n} projekt`,
    comingSoon: 'Ehhez a szinthez hamarosan érkeznek projektek.',
    order: {
      raisinFirst: {
        subtitle:
          'Fent a tökéletesre érett, lent a friss hajtások. Inkább az eredettörténet érdekel?',
        bottom: 'Itt a mag, ahol minden kezdődött. Megnéznéd, hogyan nő ki belőle?',
        label: 'Kezdjük a magnál',
      },
      noobFirst: {
        subtitle: 'Nézd, ahogy egy apró magból ráncos mazsola lesz. Túl lassú?',
        bottom: 'Még mindig nő, és vége sincs. Inkább a legérettebbel kezdenéd?',
        label: 'Ugorjunk a mazsolához',
      },
    },
  },
  card: {
    screenshot: (title) => `${title} – képernyőkép`,
    liveTitle: 'Élő oldal',
    liveOf: (title) => `${title} – élő oldal`,
    codeTitle: 'Kód a GitHubon',
    codeOf: (title) => `${title} – kód a GitHubon`,
    gitlabTitle: 'Kód a GitLabon',
    gitlabOf: (title) => `${title} – kód a GitLabon`,
    technologies: 'Technológiák',
  },
  contact: {
    button: 'Kapcsolat',
    title: 'Írj nekem',
    intro: 'Küldj egy üzenetet, és válaszolok.',
    close: 'Bezárás',
    name: 'Név',
    email: 'E-mail',
    message: 'Üzenet',
    sending: 'Küldés…',
    send: 'Üzenet küldése',
    sent: 'Köszönöm! Úton van az üzeneted, hamarosan válaszolok.',
    error: 'Sajnos nem sikerült elküldeni az üzenetet. Kérlek, próbáld újra egy kicsit később.',
    privacy:
      'Az üzeneted a Web3Formson keresztül érkezik a postafiókomba. A nevedet és az e-mail-címedet csak arra használom, hogy válaszoljak.',
  },
  footer: {
    codingSince: (year) => `${year} óta kódolok`,
    madeWith: (year) => `© ${year} · React és Vite, a GitHub Pagesen fut`,
  },
  backToTop: 'Vissza a tetejére',
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
