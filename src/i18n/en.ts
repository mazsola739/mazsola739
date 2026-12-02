import { type Profile, profile } from '../data/profile.ts'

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
  header: { cvTitle: string; cvLabel: string }
  language: { label: string; switchTo: string }
  theme: { switchTo: (next: 'light' | 'dark') => string }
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
}

export const en: Strings = {
  pageTitle: `${profile.name} – Portfolio`,
  skipToContent: 'Skip to content',
  profile,
  hero: { alsoCalled: 'Also called ', noun: 'noun', seeAlso: 'See also:' },
  header: { cvTitle: 'My CV', cvLabel: 'CV' },
  language: { label: 'HU', switchTo: 'Magyarul' },
  theme: { switchTo: (next) => `Switch to ${next} mode` },
  projects: {
    title: 'Projects',
    count: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,
    comingSoon: 'Projects for this level are coming soon.',
    order: {
      raisinFirst: {
        subtitle:
          'Aged to perfection on top, fresh sprouts at the bottom. Fancy the origin story instead?',
        bottom: 'Back at the seed, where it all began. Watch it grow the other way round?',
        label: 'Rewind to the seed',
        bottomLabel: 'Rewind to the seed',
      },
      noobFirst: {
        subtitle: 'Forward in time, year by year, watching what I know grow. Too slow for you?',
        bottom: 'Still growing, with no end in sight. Rather start with the ripest?',
        label: 'Skip to the raisin',
        bottomLabel: 'Skip to the raisin',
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
  },
  contact: {
    button: 'Contact me',
    title: 'Get in touch',
    intro: "Write me a message and I'll write back.",
    close: 'Close',
    name: 'Name',
    email: 'E-mail',
    message: 'Message',
    sending: 'Sending…',
    send: 'Send message',
    sent: "Thank you! Your message is on its way, I'll write back soon.",
    error: "Sorry, the message couldn't be sent. Please try again a bit later.",
    privacy:
      'Your message reaches my inbox through Web3Forms. I only use your name and e-mail address to write back to you.',
  },
  footer: {
    codingSince: (year) => `Coding since ${year}`,
    madeWith: (year) => `© ${year} · Made with React and Vite, runs on GitHub Pages`,
  },
  backToTop: 'Back to top',
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
