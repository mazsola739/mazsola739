import { profile } from '../data/profile.ts'
import { en, type Strings } from './en.ts'

/** In Hungarian the family name comes first. */
const nameHu = profile.name.split(' ').reverse().join(' ')

/** The page's own texts in Hungarian; the projects' texts are in data/projects.hu.ts. */
export const hu: Strings = {
  pageTitle: `${nameHu} – Portfólió`,
  skipToContent: 'Ugrás a tartalomra',
  profile: {
    name: nameHu,
    role: 'Full-stack fejlesztő',
    roleNote: 'AI-támogatással',
    definitions: [
      'Fejlesztő, aki 2020 óta kódol: egy sandboxban írt „Hello, world!”-del kezdte, ma már full-stack appokat épít.',
      'Valaki, akinek a Claude a mindennapi programozótársa (a GitHub Copilot és a ChatGPT is segít).',
    ],
    seeAlso: 'unicorn',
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
          'Visszafelé haladunk az időben: elöl a legérettebb mazsola, a végén a zsenge hajtások. Inkább az elejétől néznéd?',
        bottom:
          'Ez itt a legelső csíra, innen indult minden. Megnéznéd, hogyan lett belőle mazsola?',
        label: 'Kezdjük a csírától',
      },
      noobFirst: {
        subtitle:
          'Előre haladunk az időben: a csírából szőlő lesz, a szőlőből napon aszalt mazsola. Túl lassú?',
        bottom: 'Ez a legfrissebb termés, és még mindig érik. Inkább a legérettebbel kezdenéd?',
        label: 'Mazsolát előre',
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
  // The footer stays in English, like the names of the tools in it.
  footer: en.footer,
  backToTop: 'Vissza a tetejére',
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
