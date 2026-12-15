import portrait from '../assets/portrait.webp'
import unicorn from '../assets/unicorn.webp'
import { profile } from '../data/profile.ts'
import { useStrings } from '../i18n/language.tsx'
import { businessCard } from './businessCard.ts'
import { bodyText } from './text.ts'

/** My business card (businessCard.ts). The CV, my links and the contact button are in the header. */
export function Hero() {
  const t = useStrings()
  return (
    <section id="top" data-keep-clear className={businessCard.card} aria-labelledby="hero-title">
      <div className={businessCard.body}>
        <h1
          id="hero-title"
          className="mx-auto mb-1 w-fit text-mane text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.1] font-bold tracking-tight md:mx-0"
        >
          {t.profile.name}
        </h1>
        {/* The intro as a dictionary entry: the nickname, how it sounds and what kind of word it
            is, then the numbered meanings and a cross-reference. */}
        <p className="mb-3 text-lg text-muted">
          <span className="sr-only">{t.hero.alsoCalled}</span>
          <strong className="font-bold text-ink">{profile.nickname}</strong> {profile.pronunciation}{' '}
          <em className="font-serif">{t.hero.noun}</em>
        </p>
        <ol
          className={`mx-auto max-w-150 list-decimal space-y-1 pl-6 text-left text-pretty ${bodyText} marker:font-bold marker:text-accent md:mx-0`}
        >
          {t.profile.definitions.map((definition) => (
            <li key={definition}>{definition}</li>
          ))}
        </ol>
        {/* Left-aligned under the list's text, like a dictionary entry. */}
        <p className="mx-auto mt-auto mb-0 max-w-150 pt-3 text-left text-[0.95rem] text-muted md:mx-0">
          <em className="font-serif">{t.hero.seeAlso}</em>{' '}
          {/* The unicorn is the sponsor page's mascot: the dictionary's cross-reference leads there. */}
          <a
            className="font-bold text-ink underline decoration-accent/50 decoration-dotted underline-offset-4 transition-colors hover:text-accent"
            href="./support/"
          >
            {t.profile.seeAlso}
          </a>
        </p>
      </div>

      {/* My photo in a round frame of the rainbow mane, with my role in the pill under it, like the
          sponsor page's. From md it sits at a fixed height, the same as the sponsor page's photo, so
          switching between the pages does not jump. */}
      <div className={businessCard.photoColumn}>
        <div className={businessCard.photoFrame}>
          <img
            className={businessCard.photo}
            src={portrait}
            alt={t.profile.name}
            width={640}
            height={640}
          />
        </div>
        <p className={businessCard.pill}>
          <img className="size-6 object-contain" src={unicorn} alt="" width={24} height={24} />
          <span>
            {t.profile.role}
            {t.profile.roleNote && (
              <span className="font-semibold opacity-75"> · {t.profile.roleNote}</span>
            )}
          </span>
        </p>
      </div>
    </section>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
