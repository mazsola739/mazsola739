/** The tiers' names, lines and rewards in Hungarian, by tierKey; a tier without one stays in English. */
export const tiersHu: Record<string, { name: string; tagline: string; rewards: string[] }> = {
  '3-monthly': {
    name: 'Gumikacsa',
    tagline: 'Háp. Én elmagyarázom a kódom, te bólogatsz.',
    rewards: ['Egy kiskacsa a neved mellett a támogatói listán'],
  },
  '7-monthly': {
    name: 'Szerencsehetes',
    tagline: 'Minden hónapban te hozod a szerencsét.',
    rewards: ['A neved egy lóherével egy általad választott Noob projektben'],
  },
  '14-monthly': {
    name: 'Programozótárs',
    tagline: 'Natasa és Sura minden sort átnéz, amikor épp nem alszik rajta.',
    rewards: [
      'A neved egy általad választott Junior projektben',
      'Korai betekintés abba, amin épp dolgozom',
    ],
  },
  '39-monthly': {
    name: 'Unikornis',
    tagline: 'Olyan ritka, mint egy bugmentes kiadás.',
    rewards: [
      'A neved vagy a logód egy általad választott Medior projektben',
      'Elsőként hallasz az új eszközökről',
    ],
  },
  '77-monthly': {
    name: 'Arany Unikornis',
    tagline: 'Aranyat ér.',
    rewards: [
      'A logód egy általad választott Mazsola projekt tetején',
      'Egy köszönet a portfóliómon',
      'A feature-kéréseid előre kerülnek',
      'Helyed az Arany támogatók falán',
    ],
  },
  '5-once': {
    name: 'High Five',
    tagline: 'Luna pacsira emeli a mancsát. Ne hagyd lógva!',
    rewards: ['A neved a támogatók listáján'],
  },
  '27-once': {
    name: 'Bogár a 27. sorban',
    tagline: 'Ez nem bug, hanem feature.',
    rewards: ['A neved a támogatók listáján, egy katicával'],
  },
  '39-once': {
    name: 'Mazsola',
    tagline: 'Apró és édes. Kira köszönetet dorombol.',
    rewards: ['A neved egy általad választott Noob projektben'],
  },
  '42-once': {
    name: 'A Válasz',
    tagline: 'A válasz az életre, a világmindenségre, meg mindenre. A törölközőt ne felejtsd!',
    rewards: ['A neved egy általad választott Junior projektben'],
  },
  '82-once': {
    name: "'82 óta",
    tagline: 'Régi motoros, 8 bites szívvel.',
    rewards: ['A neved vagy a logód egy általad választott Medior projektben'],
  },
  '128-once': {
    name: '128 bites',
    tagline: '2⁷ = 128, én pedig 02. 07-én születtem. Véletlen? Nem hiszem.',
    rewards: ['A neved vagy a logód egy általad választott Mazsola projektben'],
  },
  '314-once': {
    name: 'Legendás Pí',
    tagline: 'Irracionálisan sok köszönet.',
    rewards: [
      'A logód egy általad választott Mazsola projekt tetején',
      'Helyed az Arany támogatók falán',
    ],
  },
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
