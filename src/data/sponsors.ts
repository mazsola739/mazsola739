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
  rarity: Rarity
  /** The tier's id on GitHub: with it, the card opens the profile with this tier picked. */
  tierId?: number
}

/** Where a tier's card leads: straight to that tier when its GitHub id is known. */
export const tierUrl = (tier: Tier) =>
  tier.tierId ? `${sponsorsUrl}/sponsorships?tier_id=${tier.tierId}` : sponsorsUrl

/** The key of a tier, for its Hungarian text: "7-monthly", "39-once". */
export const tierKey = (tier: Tier) => `${tier.amount}-${tier.oneTime ? 'once' : 'monthly'}`

/**
 * How rare a tier is, like gear in a game: its card wears the colour (grey, green, blue, purple,
 * gold). The monthly tiers take one each; the one-time tiers go in pairs, from green up, with one
 * gold.
 */
export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

/** The gold tiers, the VIPs: the Golden Unicorn (monthly) and the Legendary Pi (one time). */
export const isGolden = (tier: Tier) =>
  tier.name === 'Golden Unicorn' || tier.name === 'Legendary Pi'

export const tiers: Tier[] = [
  {
    amount: 3,
    oneTime: false,
    rarity: 'common',
    name: 'Rubber Duck',
    tierId: 693928,
    emoji: '🦆',
    tagline: 'Quack. I explain my code, you nod along.',
    rewards: ['Your name on the sponsors list, with a little duck'],
  },
  {
    amount: 7,
    oneTime: false,
    rarity: 'uncommon',
    name: 'Lucky Seven',
    tierId: 693929,
    emoji: '🍀',
    tagline: 'My monthly lucky charm.',
    rewards: ['Your name with a clover in a Noob project you pick'],
  },
  {
    amount: 14,
    oneTime: false,
    rarity: 'rare',
    name: 'Pair Programmer',
    tierId: 694572,
    emoji: '💻',
    tagline: 'Natasa and Sura review every line, whenever they are not napping on it.',
    rewards: ['Your name in a Junior project you pick', 'Early access to what I am building'],
  },
  {
    amount: 39,
    oneTime: false,
    rarity: 'epic',
    name: 'Unicorn',
    tierId: 693931,
    emoji: '🦄',
    tagline: 'As rare as a bug-free release.',
    rewards: ['Your name or logo in a Medior project you pick', 'First to hear about new tools'],
  },
  {
    amount: 77,
    oneTime: false,
    rarity: 'legendary',
    name: 'Golden Unicorn',
    tierId: 694573,
    emoji: '✨🦄',
    tagline: 'Worth its weight in gold.',
    rewards: [
      'Your logo at the top of a Raisin project you pick',
      'A thank-you on my portfolio',
      'Your feature requests go first',
      'A place on the Golden sponsors wall',
    ],
  },
  {
    amount: 7,
    oneTime: true,
    rarity: 'uncommon',
    name: 'Little Raisin',
    tierId: 694574,
    emoji: '🧶',
    tagline: 'Small and sweet. Kira says thanks.',
    rewards: ['Your name on the sponsors list'],
  },
  {
    amount: 27,
    oneTime: true,
    rarity: 'uncommon',
    name: 'Bug in Line 27',
    tierId: 694575,
    emoji: '🐛',
    tagline: "It's not a bug, it's a feature.",
    rewards: ['Your name on the sponsors list, with a ladybug'],
  },
  {
    amount: 39,
    oneTime: true,
    rarity: 'rare',
    name: 'Raisin',
    tierId: 694576,
    emoji: '🐾',
    tagline: 'Luna, my fluffiest cat, purrs a thank-you.',
    rewards: ['Your name in a Noob project you pick'],
  },
  {
    amount: 42,
    oneTime: true,
    rarity: 'rare',
    name: 'The Answer',
    tierId: 694577,
    emoji: '🌌',
    tagline: "The answer to life, the universe and everything. Don't forget your towel.",
    rewards: ['Your name in a Junior project you pick'],
  },
  {
    amount: 82,
    oneTime: true,
    rarity: 'epic',
    name: "Since '82",
    tierId: 694578,
    emoji: '🕹️',
    tagline: 'Old school, with an 8-bit heart.',
    rewards: ['Your name or logo in a Medior project you pick'],
  },
  {
    amount: 128,
    oneTime: true,
    rarity: 'epic',
    name: '128-bit',
    tierId: 694579,
    emoji: '🤖',
    tagline: '2⁷ = 128, and I was born on 2/7. Coincidence? I think not.',
    rewards: ['Your name or logo in a Raisin project you pick'],
  },
  {
    amount: 314,
    oneTime: true,
    rarity: 'legendary',
    name: 'Legendary Pi',
    tierId: 694580,
    emoji: '🥧',
    tagline: 'An irrational amount of thanks.',
    rewards: [
      'Your logo at the top of a Raisin project you pick',
      'A place on the Golden sponsors wall',
    ],
  },
]

/**
 * A sponsor: a name, where it links to, a logo if they sent one, and on the lists the mark of
 * their tier (a duck, a ladybug). A Golden sponsor picks their own title for the wall.
 */
export type Sponsor = { name: string; href: string; logo?: string; mark?: string; title?: string }

/**
 * The Golden Unicorns, on the wall of the support page. Empty for now: the wall says the spot is
 * waiting for the first one.
 */
export const goldenSponsors: Sponsor[] = []

/**
 * Everyone who has ever sponsored me, on the sponsors list of the support page: a name stays on it
 * for good. Empty for now: the list says it is waiting for the first name.
 */
export const sponsors: Sponsor[] = []

/**
 * How the list looks with names on it, until the first sponsor: my cats, each with the mark of a
 * tier. Not links, and gone from the page once the list has a real name.
 */
export const sampleSponsors = [
  { name: 'Natasa', mark: '🦆', tier: 'Rubber Duck' },
  { name: 'Sura', mark: '🐞', tier: 'Bug in Line 27' },
  { name: 'Kira', mark: '🧶', tier: 'Little Raisin' },
  { name: 'Luna', mark: '🐾', tier: 'Raisin' },
]

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
