/** The tiers' names, lines and rewards in Hungarian, by tierKey; a tier without one stays in English. */
export const tiersHu: Record<string, { name: string; tagline: string; rewards: string[] }> = {
  '3-monthly': {
    name: 'Gumikacsa',
    tagline: 'Háp. Én magyarázok, te figyelsz, a bug elmenekül.',
    rewards: ['A neved a támogatók listáján, egy kis kacsával'],
  },
  '7-monthly': {
    name: 'Szerencsehetes',
    tagline: 'A havi talizmánom.',
    rewards: [
      'A neved egy lóherével egy általad választott Noob projektben: Matchmaker, Rika Ipsum…',
    ],
  },
  '14-monthly': {
    name: 'Programozótárs',
    tagline: 'Natasa és Sura jóváhagyja, főleg úgy, hogy ráül a billentyűzetre.',
    rewards: [
      'A neved egy általad választott Junior projektben: RikaBuild, Next.js Blog…',
      'Elsőként hallasz az új eszközökről',
    ],
  },
  '39-monthly': {
    name: 'Unikornis',
    tagline: 'Ritka, varázslatos, és mellettem áll.',
    rewards: [
      'A neved vagy a logód egy általad választott Medior projektben: Rikaflix, Unicorn Theme…',
      'Elsőként hallasz az új eszközökről',
    ],
  },
  '77-monthly': {
    name: 'Arany Unikornis',
    tagline: 'Színarany. Tiéd a VIP-hely.',
    rewards: [
      'A logód egy általad választott Mazsola projekt tetején: Rika AI Dev Kit, Wicked Plan…',
      'Egy köszönet a portfóliómon',
      'A kéréseid előre kerülnek',
    ],
  },
  '7-once': {
    name: 'Kis mazsola',
    tagline: 'Apró és édes. Kira köszöni.',
    rewards: ['A neved a támogatók listáján'],
  },
  '27-once': {
    name: 'Bogár a 27. sorban',
    tagline: 'Megvan, lecsaptuk, együtt.',
    rewards: ['A neved a támogatók listáján, egy katicával'],
  },
  '39-once': {
    name: 'Mazsola',
    tagline: 'Luna lassan rád pislog. Ez macskául azt jelenti: szeretlek.',
    rewards: ['A neved egy általad választott Noob projektben: Matchmaker, Rika Ipsum…'],
  },
  '42-once': {
    name: 'A Válasz',
    tagline: 'Az élet, a világmindenség meg a nyílt forráskód. A törölközőt ne felejtsd!',
    rewards: ['A neved egy általad választott Junior projektben: RikaBuild, Next.js Blog…'],
  },
  '82-once': {
    name: "'82 óta",
    tagline: 'Régi motoros, 8 bites szívvel.',
    rewards: [
      'A neved vagy a logód egy általad választott Medior projektben: Rikaflix, Unicorn Theme…',
    ],
  },
  '128-once': {
    name: '128 bites',
    tagline: '128 = 2⁷, a szülinapom pedig 02. 07. Torta mindenkinek! 🎂',
    rewards: [
      'A neved vagy a logód egy általad választott Mazsola projektben: Rika AI Dev Kit, Wicked Plan…',
    ],
  },
  '314-once': {
    name: 'Legendás Pí',
    tagline: 'Irracionálisan sok köszönet.',
    rewards: [
      'A logód egy általad választott Mazsola projekt tetején: Rika AI Dev Kit, Wicked Plan…',
      'Helyed az Arany támogatók falán',
    ],
  },
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
