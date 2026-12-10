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

/** 7 and 39 are my lucky numbers: their tiers get a clover. */
export const LUCKY = [7, 39]

/** The gold tiers, the VIPs: the Golden Unicorn (monthly) and the Legendary Pi (one time). */
export const isGolden = (tier: Tier) =>
  tier.name === 'Golden Unicorn' || tier.name === 'Legendary Pi'

export const tiers: Tier[] = [
  {
    amount: 3,
    oneTime: false,
    name: 'Rubber Duck',
    emoji: '🦆',
    perks: 'You listen while my code explains itself. Thank you!',
  },
  {
    amount: 7,
    oneTime: false,
    name: 'Lucky Seven',
    emoji: '🍀',
    perks: "Seven is my lucky number, so you're my lucky charm. Your name on the sponsors list.",
  },
  {
    amount: 14,
    oneTime: false,
    name: 'Pair Programmer',
    emoji: '💻',
    perks:
      'Natasa (grey) and Sura (black): two cats, one keyboard, and you code along with us. Your name on the sponsors list and early word of new tools.',
  },
  {
    amount: 39,
    oneTime: false,
    name: 'Unicorn',
    emoji: '🦄',
    perks:
      'My other lucky number, for the rarest kind of sponsor. Your name or logo in the Rika AI Dev Kit README, with a unicorn.',
  },
  {
    amount: 77,
    oneTime: false,
    name: 'Golden Unicorn',
    emoji: '✨🦄',
    perks:
      'Two lucky sevens, the gold VIP of my sponsors. Your name or logo highlighted in the Rika AI Dev Kit README and on its website, a thank-you on my portfolio, and your feature requests go first.',
  },
  {
    amount: 7,
    oneTime: true,
    name: 'Little Raisin',
    emoji: '🍇',
    perks:
      'A tiny, sweet thank-you from me (Mazsola, my nickname, means raisin) and Kira, my little white cat.',
  },
  {
    amount: 27,
    oneTime: true,
    name: 'Bug in Line 27',
    emoji: '🐛',
    perks: 'You found the bug on line 27, and squashed it with me. Thank you!',
  },
  {
    amount: 39,
    oneTime: true,
    name: 'Raisin',
    emoji: '🍇',
    perks:
      'My lucky number, and Luna, my fluffy white cat, purrs for you. Your name on the sponsors list for a year.',
  },
  {
    amount: 42,
    oneTime: true,
    name: 'The Answer',
    emoji: '🌌',
    perks:
      'To life, the universe and my open source time. Your name on the sponsors list for a year.',
  },
  {
    amount: 82,
    oneTime: true,
    name: "Since '82",
    emoji: '🕹️',
    perks:
      'Born on 7 February 1982 (yes, a lucky seven), in the 8-bit days. Your name or logo in the Rika AI Dev Kit README for a year.',
  },
  {
    amount: 128,
    oneTime: true,
    name: '128-bit',
    emoji: '🤖',
    perks:
      'Enough bits for a whole AI. Your name or logo in the Rika AI Dev Kit README for a year.',
  },
  {
    amount: 314,
    oneTime: true,
    name: 'Legendary Pi',
    emoji: '🥧',
    perks:
      'A legendary slice of π, the gold VIP of my one-time sponsors. Your name or logo in the Rika AI Dev Kit README and on its website, among the Golden sponsors, for a year.',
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
