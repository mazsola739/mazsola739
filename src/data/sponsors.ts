/** My GitHub Sponsors profile: every tier and every button of the support page goes there. */
export const sponsorsUrl = 'https://github.com/sponsors/mazsola739'

/**
 * A tier of my GitHub Sponsors profile, as the profile shows it: the price in dollars, monthly or
 * one time, the name with its emoji, and what the sponsor gets. The texts come from the profile;
 * when a tier changes there, change it here too (sponsors.hu.ts has the Hungarian texts).
 */
export type Tier = {
  amount: number
  oneTime: boolean
  name: string
  emoji: string
  perks: string
}

/** The key of a tier, for its Hungarian text: "7-monthly", "39-once". */
export const tierKey = (tier: Tier) => `${tier.amount}-${tier.oneTime ? 'once' : 'monthly'}`

/** The gold tiers, the VIPs: the Golden Unicorn (monthly) and the Legendary Pi (one time). */
export const isGolden = (tier: Tier) =>
  tier.name === 'Golden Unicorn' || tier.name === 'Legendary Pi'

export const tiers: Tier[] = [
  {
    amount: 3,
    oneTime: false,
    name: 'Rubber Duck',
    emoji: '🦆',
    perks:
      'You listen while my code explains itself. Your name on the sponsors list, with a little duck.',
  },
  {
    amount: 7,
    oneTime: false,
    name: 'Lucky Seven',
    emoji: '🍀',
    perks:
      "Seven is my lucky number, so you're my lucky charm. Your name with a clover in the README of a small project you pick, like Matchmaker or Rika Ipsum.",
  },
  {
    amount: 14,
    oneTime: false,
    name: 'Pair Programmer',
    emoji: '💻',
    perks:
      'Natasa and Sura review every line I write, mostly by sitting on the keyboard. Your name in the README of a big project you pick, like Rikaflix or the Unicorn Theme, and early word of new tools.',
  },
  {
    amount: 39,
    oneTime: false,
    name: 'Unicorn',
    emoji: '🦄',
    perks:
      'For the rarest kind of sponsor. Your name or logo in the Rika AI Dev Kit README, with a unicorn.',
  },
  {
    amount: 77,
    oneTime: false,
    name: 'Golden Unicorn',
    emoji: '✨🦄',
    perks:
      'The gold VIP of my sponsors. Your logo shines at the top of the Rika AI Dev Kit README and on its website, a thank-you on my portfolio, and your wishes jump the queue.',
  },
  {
    amount: 7,
    oneTime: true,
    name: 'Little Raisin',
    emoji: '🍇',
    perks:
      'A tiny, sweet thank-you from me and Kira, my little white cat. Your name on the sponsors list.',
  },
  {
    amount: 27,
    oneTime: true,
    name: 'Bug in Line 27',
    emoji: '🐛',
    perks:
      'You found the bug on line 27, and squashed it with me. Your name on the sponsors list, with a ladybug.',
  },
  {
    amount: 39,
    oneTime: true,
    name: 'Raisin',
    emoji: '🍇',
    perks:
      'Luna approves your sponsorship with a slow blink. Your name in the README of a small project you pick, like Matchmaker or Rika Ipsum.',
  },
  {
    amount: 42,
    oneTime: true,
    name: 'The Answer',
    emoji: '🌌',
    perks:
      "To life, the universe and my open source time. Your name in the README of a big project you pick, like Rikaflix or Wicked Plan. Don't forget your towel.",
  },
  {
    amount: 82,
    oneTime: true,
    name: "Since '82",
    emoji: '🕹️',
    perks:
      'Old school, from the 8-bit days. Your name or logo in the READMEs of two big projects you pick.',
  },
  {
    amount: 128,
    oneTime: true,
    name: '128-bit',
    emoji: '🤖',
    perks: '128 = 2⁷, and my birthday is 2/7. Your name or logo in the Rika AI Dev Kit README.',
  },
  {
    amount: 314,
    oneTime: true,
    name: 'Legendary Pi',
    emoji: '🥧',
    perks:
      'A legendary slice of π, the gold VIP of my one-time sponsors. Your logo at the top of the Rika AI Dev Kit README and on its website, among the Golden sponsors.',
  },
]

/** A sponsor on the wall: a name, where it links to, and a logo if they sent one. */
export type Sponsor = { name: string; href: string; logo?: string }

/**
 * The Golden Unicorns, on the wall of the support page. Empty for now: the wall says the spot is
 * waiting for the first one.
 */
export const goldenSponsors: Sponsor[] = []

/** The projects a sponsorship supports: their cards come from projects.ts. */
export const supportedProjects = ['Rika AI Dev Kit', 'json-tabifier', 'Rika Unicorn Theme']

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
