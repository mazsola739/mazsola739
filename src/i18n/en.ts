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
}

export const en: Strings = {
  pageTitle: `${profile.name} – Portfolio`,
  skipToContent: 'Skip to content',
  profile,
  hero: { alsoCalled: 'Also called ', noun: 'noun', seeAlso: 'See also:' },
  header: { cvTitle: 'My CV', cvLabel: 'CV' },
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
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
