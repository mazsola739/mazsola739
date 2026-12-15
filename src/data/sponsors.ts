/** My GitHub Sponsors profile: every tier and every button of the support page goes there. */
export const sponsorsUrl = 'https://github.com/sponsors/mazsola739'

/**
 * A tier of my GitHub Sponsors profile: the price in dollars, monthly or one time, the name with
 * its emoji, a short line to smile at, and what the sponsor gets. When a tier changes
 * on the profile, change it here too (sponsors.hu.ts has the Hungarian texts).
 */
export type Tier = {
  amount: number
  oneTime: boolean
  name: string
  emoji: string
  tagline: string
  perks: Perks
  rarity: Rarity
  /** The tier's id on GitHub: with it, the card opens the profile with this tier picked. */
  tierId?: number
}

/**
 * What a tier comes with besides the name on the sponsors list, which every tier has. The cards
 * tick these off, like subscription plans.
 */
export type Perks = {
  /** A place in a project of this level, picked by the sponsor; `top` puts it at the top. */
  project?: 1 | 2 | 3 | 4
  top?: boolean
  /** A logo in that place, not only a name. */
  logo?: boolean
  /** Early access, first to hear the news. */
  early?: boolean
  thanks?: boolean
  requests?: boolean
  wall?: boolean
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
    perks: {},
  },
  {
    amount: 7,
    oneTime: false,
    rarity: 'uncommon',
    name: 'Lucky Seven',
    tierId: 693929,
    emoji: '🍀',
    tagline: 'My monthly lucky charm.',
    perks: { project: 1 },
  },
  {
    amount: 14,
    oneTime: false,
    rarity: 'rare',
    name: 'Pair Programmer',
    tierId: 694572,
    emoji: '💻',
    tagline: 'Natasa and Sura review every line, whenever they are not napping on it.',
    perks: { project: 2, early: true },
  },
  {
    amount: 39,
    oneTime: false,
    rarity: 'epic',
    name: 'Unicorn',
    tierId: 693931,
    emoji: '🦄',
    tagline: 'As rare as a bug-free release.',
    perks: { project: 3, logo: true, early: true },
  },
  {
    amount: 77,
    oneTime: false,
    rarity: 'legendary',
    name: 'Golden Unicorn',
    tierId: 694573,
    emoji: '✨🦄',
    tagline: 'Worth its weight in gold.',
    perks: { project: 4, top: true, logo: true, thanks: true, requests: true, wall: true },
  },
  {
    amount: 5,
    oneTime: true,
    rarity: 'uncommon',
    name: 'High Five',
    tierId: 696786,
    emoji: '🐾',
    tagline: 'Luna raises a paw. Don’t leave her hanging.',
    perks: {},
  },
  {
    amount: 27,
    oneTime: true,
    rarity: 'uncommon',
    name: 'Bug in Line 27',
    tierId: 694575,
    emoji: '🐛',
    tagline: "It's not a bug, it's a feature.",
    perks: {},
  },
  {
    amount: 39,
    oneTime: true,
    rarity: 'rare',
    name: 'Raisin',
    tierId: 694576,
    emoji: '🧶',
    tagline: 'Small and sweet. Kira purrs a thank-you.',
    perks: { project: 1 },
  },
  {
    amount: 42,
    oneTime: true,
    rarity: 'rare',
    name: 'The Answer',
    tierId: 694577,
    emoji: '🌌',
    tagline: "The answer to life, the universe and everything. Don't forget your towel.",
    perks: { project: 2 },
  },
  {
    amount: 82,
    oneTime: true,
    rarity: 'epic',
    name: "Since '82",
    tierId: 694578,
    emoji: '🕹️',
    tagline: 'Old school, with an 8-bit heart.',
    perks: { project: 3, logo: true },
  },
  {
    amount: 128,
    oneTime: true,
    rarity: 'epic',
    name: '128-bit',
    tierId: 694579,
    emoji: '🤖',
    tagline: '2⁷ = 128, and I was born on 2/7. Coincidence? I think not.',
    perks: { project: 4, logo: true },
  },
  {
    amount: 314,
    oneTime: true,
    rarity: 'legendary',
    name: 'Legendary Pi',
    tierId: 694580,
    emoji: '🥧',
    tagline: 'An irrational amount of thanks.',
    perks: { project: 4, top: true, logo: true, wall: true },
  },
]

/**
 * A sponsor: a name, where it links to, a logo if they sent one, and for the sponsors list their
 * tier's key (tierKey: "3-monthly"), which puts them in that tier's group. A Golden sponsor picks
 * their own title for the wall.
 */
export type Sponsor = { name: string; href: string; logo?: string; tier?: string; title?: string }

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
 * How the list looks with names on it, until the first sponsor: my cats, each in a tier's group.
 * Not links, and gone from the page once the list has a real name.
 */
export const sampleSponsors = [
  { name: 'Natasa', tier: '3-monthly' },
  { name: 'Sura', tier: '27-once' },
  { name: 'Kira', tier: '39-once' },
  { name: 'Luna', tier: '5-once' },
]

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
