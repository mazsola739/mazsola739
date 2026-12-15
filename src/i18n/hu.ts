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
    roleNote: 'AI-támogatott',
    definitions: [
      'Fejlesztő, aki 2020 óta kódol: egy sandboxban írt „Hello, world!”-del kezdte, ma már full-stack appokat épít.',
      'Valaki, akinek Claude a mindennapi programozótársa – vagy ő Claude-é, ezt még nem döntötték el (a GitHub Copilot és a ChatGPT is besegít).',
    ],
    seeAlso: 'unikornis',
  },
  hero: { alsoCalled: 'Becenév: ', noun: 'főnév', seeAlso: 'Lásd még:' },
  header: {
    cvTitle: 'Az önéletrajzom',
    cvLabel: 'CV',
    sponsorTitle: 'Támogass',
    homeTitle: 'Vissza a portfólióhoz',
    supportNav: {
      tiers: 'Szintek',
      levels: 'Projektek',
      golden: 'Arany fal',
      sponsors: 'Támogatók',
    },
  },
  language: { label: 'EN', name: 'English', switchTo: 'In English' },
  theme: {
    switchTo: (next) => (next === 'dark' ? 'Váltás sötét módra' : 'Váltás világos módra'),
    label: (next) => (next === 'dark' ? 'Sötét' : 'Világos'),
  },
  projects: {
    title: 'Projektek',
    // After a number, Hungarian nouns stay singular: 1 projekt, 5 projekt.
    count: (n) => `${n} projekt`,
    comingSoon: 'Ehhez a szinthez hamarosan érkeznek projektek.',
    order: {
      raisinFirst: {
        subtitle:
          'Visszafelé haladunk az időben, a mai projektektől az első próbálkozásokig. Túl gyors?',
        bottom: 'Lent vagyunk a gyökereknél, innen nőtt ki minden. Mesélhetem időrendben?',
        label: 'Kezdjük az elején!',
        bottomLabel: 'Indulhat a mese!',
      },
      noobFirst: {
        subtitle:
          'Előre haladunk az időben: évről évre követheted, hogyan bővült a tudásom. Túl lassú?',
        bottom: 'Itt tartok ma, de a történetnek még nincs vége. Jöjjenek elöl a legfrissebbek?',
        label: 'Ugorjunk a végére!',
        bottomLabel: 'Tekerjük vissza!',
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
    underConstructionLabel: 'Még épül',
  },
  contact: {
    button: 'Kapcsolat',
    title: 'Írj nekem',
    intro: 'Kérdés, ötlet vagy csak egy szia – a postaládám nem válogatós.',
    close: 'Bezárás',
    name: 'Név',
    email: 'E-mail',
    message: 'Üzenet',
    sending: 'Küldés…',
    send: 'Üzenet küldése',
    sent: 'Köszönöm! Úton van az üzeneted, hamarosan válaszolok.',
    error: 'Sajnos nem sikerült elküldeni az üzenetet. Kérlek, próbáld újra egy kicsit később.',
    privacy:
      'Az üzeneted a Web3Formson át érkezik hozzám. A nevedet és az e-mail-címedet csak a válaszhoz használom.',
  },
  // The footer stays in English, like the names of the tools in it.
  footer: en.footer,
  backToTop: 'Vissza a tetejére',
  support: {
    pageTitle: 'Támogasd Rikát – GitHub Sponsors',
    label: 'Nyílt forráskód',
    labelNote: 'Általad hajtva',
    title: 'Támogasd Rikát',
    code: {
      todo: 'cicát le a billentyűzetről',
      coffee: 'coffee',
      support: 'urSupport',
      you: 'Veled marad minden ingyen',
      result: 'boldog Rika 💙',
      run: 'Futtasd le',
    },
    button: 'Támogatás a GitHubon',
    customAmount: 'Bármekkora összeg jól jön: a GitHubon saját összeget is választhatsz.',
    everyTier: 'Minden szinttel felkerül a neved a támogatói listára.',
    tiersTitle: 'Válassz szintet',
    monthly: 'Havonta',
    monthlyNote: 'A jutalmak addig tartanak, amíg támogatsz.',
    oneTime: 'Egyszeri',
    oneTimeNote: 'A jutalmak egy évig tartanak.',
    perMonth: 'havonta',
    once: 'egyszer',
    rarity: {
      common: 'Gyakori',
      uncommon: 'Szokatlan',
      rare: 'Ritka',
      epic: 'Epikus',
      legendary: 'Legendás',
    },
    pick: 'Ezt választom',
    included: 'Jár hozzá',
    plus: (name) => `${name} összes jutalma, és még`,
    same: (name) => `Ugyanaz, mint: ${name}`,
    perks: {
      list: 'Név a támogatók listáján',
      project: (level) => `Név egy ${level} projektben`,
      projectTop: (level) => `Egy ${level} projekt tetején`,
      anyProject: 'Név egy projektben',
      logo: 'A logód is kikerül',
      early: 'Előbb hallod a híreket',
      thanks: 'Köszönet a portfóliómon',
      requests: 'A kéréseid előre kerülnek',
      wall: 'Arany támogatók fala',
    },
    choose: (name) => `${name} választása a GitHub Sponsorson`,
    levelsTitle: 'Válassz projektet',
    levelsSubtitle:
      'A támogatásod szintje dönti el a projekt szintjét, a projektet te választod. Mindegyik élőben nyílik meg.',
    goldenTitle: 'Arany támogatók',
    goldenSubtitle: 'A legfényesebb támogatók, díszhellyel ezen a falon.',
    goldenSample: 'Minta',
    goldenSampleName: 'Lehetnél te is',
    goldenSampleTitle: '✨ Válassz címet',
    sponsorsTitle: 'Támogatók',
    sponsorsSubtitle: 'Mindenki, aki valaha támogatott: aki egyszer felkerült, az rajta is marad.',
    sponsorsEmpty: 'Ide jön a neved. 🦆 A lista az első támogatójára vár.',
    goldenEmpty:
      'Ez a fal még az első Arany Unikornisára vár. ✨🦄 A te fotód, a te neved, és egy cím, amit te magad választasz.',
    portfolio: 'Minden projektem, az elsőtől a legújabbig, a portfóliómon van.',
    thanks: 'Köszönöm, hogy itt vagy. Viszlát, és kösz a sok támogatást!',
  },
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
