import { type Profile, profile } from '../data/profile.ts'
import type { Rarity } from '../data/sponsors.ts'

/**
 * The English texts of the page around the data: buttons, labels, the order switch, the footer.
 * The profile's texts stay in profile.ts and the projects' in projects.ts; hu.ts has the same
 * shape in Hungarian.
 */
export type Strings = {
  /** The page's <title>. */
  pageTitle: string
  skipToContent: string
  profile: Pick<Profile, 'name' | 'role' | 'roleNote' | 'definitions' | 'seeAlso'>
  hero: { alsoCalled: string; noun: string; seeAlso: string }
  header: {
    cvTitle: string
    cvLabel: string
    sponsorTitle: string
    homeTitle: string
    /** The support page's own menu: its sections. */
    supportNav: { tiers: string; levels: string; golden: string; sponsors: string }
  }
  /** label: the other language's code, shown like an icon; name: that language's name, for screen readers. */
  language: { label: string; name: string; switchTo: string }
  theme: {
    switchTo: (next: 'light' | 'dark') => string
    /** The theme button's label for screen readers: the mode it switches to. */
    label: (next: 'light' | 'dark') => string
  }
  projects: {
    title: string
    count: (n: number) => string
    comingSoon: string
    order: {
      raisinFirst: { subtitle: string; bottom: string; label: string; bottomLabel: string }
      noobFirst: { subtitle: string; bottom: string; label: string; bottomLabel: string }
    }
  }
  card: {
    screenshot: (title: string) => string
    liveTitle: string
    liveOf: (title: string) => string
    codeTitle: string
    codeOf: (title: string) => string
    gitlabTitle: string
    gitlabOf: (title: string) => string
    technologies: string
    /** Title of a link button on a card that is still being built. */
    /** The label beside the title of a card that is still being built. */
    underConstructionLabel: string
  }
  contact: {
    button: string
    title: string
    intro: string
    close: string
    name: string
    email: string
    message: string
    sending: string
    send: string
    sent: string
    error: string
    privacy: string
  }
  footer: { codingSince: (year: number) => string; madeWith: (year: number) => string }
  backToTop: string
  /** The support page (support/index.html): the GitHub Sponsors tiers. */
  support: {
    pageTitle: string
    label: string
    labelNote: string
    title: string
    /** What kind of word the intro's signature is, like the portfolio's "noun". */
    /** The introduction, written as a function: comments, calls, what it returns, its button. */
    code: {
      todo: string
      coffee: string
      support: string
      you: string
      result: string
      run: string
    }
    button: string
    customAmount: string
    /** Above the tiers: the sponsors list comes with every tier, the cards list the extras. */
    everyTier: string
    tiersTitle: string
    monthly: string
    monthlyNote: string
    oneTime: string
    oneTimeNote: string
    perMonth: string
    once: string
    /** A tier's rarity as a label on its card, like loot in a game. */
    rarity: Record<Rarity, string>
    pick: string
    included: string
    /** The line over a card's perks that builds on the cheaper tier before it. */
    plus: (name: string) => string
    /** Where a tier adds nothing to the one before it. */
    same: (name: string) => string
    /** The rows of the tier cards: what comes with a tier and what does not. */
    perks: {
      list: string
      project: (level: string) => string
      projectTop: (level: string) => string
      anyProject: string
      logo: string
      early: string
      thanks: string
      requests: string
      wall: string
    }
    choose: (name: string) => string
    levelsTitle: string
    levelsSubtitle: string
    goldenTitle: string
    goldenSubtitle: string
    goldenEmpty: string
    goldenSample: string
    /** The sample place on the Golden wall: who could be there, and the title they would pick. */
    goldenSampleName: string
    goldenSampleTitle: string
    sponsorsTitle: string
    sponsorsSubtitle: string
    sponsorsEmpty: string
    portfolio: string
    thanks: string
  }
}

export const en: Strings = {
  pageTitle: `${profile.name} – Portfolio`,
  skipToContent: 'Skip to content',
  profile,
  hero: { alsoCalled: 'Also called ', noun: 'noun', seeAlso: 'See also:' },
  header: {
    cvTitle: 'My CV',
    cvLabel: 'CV',
    sponsorTitle: 'Sponsor me',
    homeTitle: 'Back to the portfolio',
    supportNav: { tiers: 'Tiers', levels: 'Projects', golden: 'Golden wall', sponsors: 'Sponsors' },
  },
  language: { label: 'HU', name: 'Magyar', switchTo: 'Magyarul' },
  theme: {
    switchTo: (next) => `Switch to ${next} mode`,
    label: (next) => (next === 'dark' ? 'Dark' : 'Light'),
  },
  projects: {
    title: 'Projects',
    count: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,
    comingSoon: 'Projects for this level are coming soon.',
    order: {
      raisinFirst: {
        subtitle: 'Going back in time, from my latest projects to my first attempts. Too fast?',
        bottom: 'Down at the roots, where everything grew from. Shall I tell it in order?',
        label: 'Start at the beginning!',
        bottomLabel: 'Let the story begin!',
      },
      noobFirst: {
        subtitle: 'Forward in time: follow year by year how what I know grew. Too slow?',
        bottom: "This is where I am today, but the story isn't over yet. Newest first?",
        label: 'Skip to the end!',
        bottomLabel: 'Rewind!',
      },
    },
  },
  card: {
    screenshot: (title) => `${title} – screenshot`,
    liveTitle: 'Live site',
    liveOf: (title) => `Live site of ${title}`,
    codeTitle: 'Code on GitHub',
    codeOf: (title) => `Code of ${title} on GitHub`,
    gitlabTitle: 'Code on GitLab',
    gitlabOf: (title) => `Code of ${title} on GitLab`,
    technologies: 'Technologies',
    underConstructionLabel: 'Under construction',
  },
  contact: {
    button: 'Contact me',
    title: 'Drop me a line',
    intro: "A question, an idea or just a hello – my inbox isn't picky.",
    close: 'Close',
    name: 'Name',
    email: 'E-mail',
    message: 'Message',
    sending: 'Sending…',
    send: 'Send message',
    sent: "Thank you! Your message is on its way, I'll write back soon.",
    error: "Sorry, the message couldn't be sent. Please try again a bit later.",
    privacy:
      'Your message reaches me through Web3Forms. I only use your name and e-mail address to reply.',
  },
  footer: {
    codingSince: (year) => `Coding since ${year}`,
    madeWith: (year) => `© ${year} · Made with React and Vite, runs on GitHub Pages`,
  },
  backToTop: 'Back to top',
  support: {
    pageTitle: `Sponsor ${profile.nickname} – GitHub Sponsors`,
    label: 'Open source',
    labelNote: 'Powered by you',
    title: `Sponsor ${profile.nickname}`,
    code: {
      todo: 'cat off the keyboard',
      coffee: 'coffee',
      support: 'urSupport',
      you: 'Your support keeps it free',
      result: 'happy Rika 💙',
      run: 'Run it',
    },
    button: 'Sponsor on GitHub',
    customAmount: 'Any amount works: GitHub also lets you pick your own.',
    everyTier: 'Every tier puts your name on the sponsors list.',
    tiersTitle: 'Pick your tier',
    monthly: 'Monthly',
    monthlyNote: 'The rewards last as long as you sponsor.',
    oneTime: 'One time',
    oneTimeNote: 'The rewards last a year.',
    perMonth: 'a month',
    once: 'one time',
    rarity: {
      common: 'Common',
      uncommon: 'Uncommon',
      rare: 'Rare',
      epic: 'Epic',
      legendary: 'Legendary',
    },
    pick: 'Choose',
    included: 'Included',
    plus: (name) => `Everything in ${name}, plus`,
    same: (name) => `The same as ${name}`,
    perks: {
      list: 'Name on the sponsors list',
      project: (level) => `Your name in a ${level} project`,
      projectTop: (level) => `At the top of a ${level} project`,
      anyProject: 'Your name in a project',
      logo: 'Your logo there too',
      early: 'News before everyone',
      thanks: 'A thank-you on my portfolio',
      requests: 'Your requests go first',
      wall: 'The Golden sponsors wall',
    },
    choose: (name) => `Choose ${name} on GitHub Sponsors`,
    levelsTitle: 'Pick your project',
    levelsSubtitle: 'Your tier says the level, you pick the project. Each one opens live.',
    goldenTitle: 'Golden sponsors',
    goldenSubtitle: 'The brightest sponsors, with a place of honour on this wall.',
    goldenSample: 'Sample',
    goldenSampleName: 'It could be you',
    goldenSampleTitle: '✨ Pick your title',
    sponsorsTitle: 'Sponsors',
    sponsorsSubtitle: 'Everyone who has ever sponsored me: once on the list, always on the list.',
    sponsorsEmpty: 'Your name here. 🦆 The list is waiting for its first sponsor.',
    goldenEmpty:
      'This wall is still waiting for its first Golden Unicorn. ✨🦄 Your photo, your name, and a title you pick yourself.',
    portfolio: 'Every project, from the first to the newest, is on my portfolio.',
    thanks: 'Thank you for being here. So long, and thanks for all the support!',
  },
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
