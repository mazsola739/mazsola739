/** My GitHub Sponsors profile: every tier and every button of the support page goes there. */
export const sponsorsUrl = 'https://github.com/sponsors/mazsola739'

/**
 * A tier of my GitHub Sponsors profile: the price in dollars, monthly or one time, the name with
 * its emoji, a short line to smile at, and the list of what the sponsor gets. When a tier changes
 * on the profile, change it here too (sponsors.hu.ts has the Hungarian texts).
 */
export type Tier = {
  amount: number
  oneTime: boolean
  name: string
  emoji: string
  tagline: string
  rewards: string[]
  /** The tier's id on GitHub: with it, the card opens the profile with this tier picked. */
  tierId?: number
}

/** Where a tier's card leads: straight to that tier when its GitHub id is known. */
export const tierUrl = (tier: Tier) =>
  tier.tierId ? `${sponsorsUrl}/sponsorships?tier_id=${tier.tierId}` : sponsorsUrl

/** The key of a tier, for its Hungarian text: "7-monthly", "39-once". */
export const tierKey = (tier: Tier) => `${tier.amount}-${tier.oneTime ? 'once' : 'monthly'}`

/** How rare a tier is, like loot: its card wears the colour. */
export type Rarity = 'common' | 'rare' | 'elite' | 'vip'

/**
 * The rarity of a tier: the gold ones are VIP, a Medior or Raisin project is elite, a Noob or
 * Junior project is rare, and a place on the sponsors list is common.
 */
export const rarity = (tier: Tier): Rarity => {
  if (isGolden(tier)) return 'vip'
  const rewards = tier.rewards.join(' ')
  if (/Medior|Raisin/.test(rewards)) return 'elite'
  if (/Noob|Junior/.test(rewards)) return 'rare'
  return 'common'
}

/** The gold tiers, the VIPs: the Golden Unicorn (monthly) and the Legendary Pi (one time). */
export const isGolden = (tier: Tier) =>
  tier.name === 'Golden Unicorn' || tier.name === 'Legendary Pi'

export const tiers: Tier[] = [
  {
    amount: 3,
    oneTime: false,
    name: 'Rubber Duck',
    tierId: 693928,
    emoji: '🦆',
    tagline: 'Quack. I explain, you listen, the bug runs away.',
    rewards: ['Your name on the sponsors list, with a little duck'],
  },
  {
    amount: 7,
    oneTime: false,
    name: 'Lucky Seven',
    tierId: 693929,
    emoji: '🍀',
    tagline: 'My monthly lucky charm.',
    rewards: ['Your name with a clover in a Noob project you pick: Matchmaker, Rika Ipsum…'],
  },
  {
    amount: 14,
    oneTime: false,
    name: 'Pair Programmer',
    emoji: '💻',
    tagline: 'Natasa and Sura approve, mostly by sitting on the keyboard.',
    rewards: [
      'Your name in a Junior project you pick: RikaBuild, Next.js Blog…',
      'First to hear about new tools',
    ],
  },
  {
    amount: 39,
    oneTime: false,
    name: 'Unicorn',
    tierId: 693931,
    emoji: '🦄',
    tagline: 'Rare, magical, and on my side.',
    rewards: [
      'Your name or logo in a Medior project you pick: Rikaflix, Unicorn Theme…',
      'First to hear about new tools',
    ],
  },
  {
    amount: 77,
    oneTime: false,
    name: 'Golden Unicorn',
    emoji: '✨🦄',
    tagline: 'Pure gold. The VIP seat is yours.',
    rewards: [
      'Your logo at the top of a Raisin project you pick: Rika AI Dev Kit, Wicked Plan…',
      'A thank-you on my portfolio',
      'Your wishes jump the queue',
    ],
  },
  {
    amount: 7,
    oneTime: true,
    name: 'Little Raisin',
    emoji: '🍇',
    tagline: 'Small and sweet. Kira says thanks.',
    rewards: ['Your name on the sponsors list'],
  },
  {
    amount: 27,
    oneTime: true,
    name: 'Bug in Line 27',
    emoji: '🐛',
    tagline: 'Found it, squashed it, together.',
    rewards: ['Your name on the sponsors list, with a ladybug'],
  },
  {
    amount: 39,
    oneTime: true,
    name: 'Raisin',
    emoji: '🍇',
    tagline: "Luna gives you a slow blink. That's cat for love.",
    rewards: ['Your name in a Noob project you pick: Matchmaker, Rika Ipsum…'],
  },
  {
    amount: 42,
    oneTime: true,
    name: 'The Answer',
    emoji: '🌌',
    tagline: "Life, the universe and open source. Don't forget your towel.",
    rewards: ['Your name in a Junior project you pick: RikaBuild, Next.js Blog…'],
  },
  {
    amount: 82,
    oneTime: true,
    name: "Since '82",
    emoji: '🕹️',
    tagline: 'Old school, with an 8-bit heart.',
    rewards: ['Your name or logo in a Medior project you pick: Rikaflix, Unicorn Theme…'],
  },
  {
    amount: 128,
    oneTime: true,
    name: '128-bit',
    emoji: '🤖',
    tagline: '128 = 2⁷, and 2/7 is my birthday. Cake for everyone. 🎂',
    rewards: ['Your name or logo in a Raisin project you pick: Rika AI Dev Kit, Wicked Plan…'],
  },
  {
    amount: 314,
    oneTime: true,
    name: 'Legendary Pi',
    emoji: '🥧',
    tagline: 'An irrational amount of thanks.',
    rewards: [
      'Your logo at the top of a Raisin project you pick: Rika AI Dev Kit, Wicked Plan…',
      'A place on the Golden sponsors wall',
    ],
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
