import portrait from '../assets/portrait.webp'
import unicorn from '../assets/unicorn.webp'
import { profile } from '../data/profile.ts'
import { useStrings } from '../i18n/language.tsx'

/**
 * My business card, in the colours of the header's buttons. On phones everything is centred, with
 * my photo on top; from md up the text is on the left and the photo on the right, on a card shaped
 * like a real one (9 × 5). The CV, my links and the contact button are in the header.
 */
export function Hero() {
  const t = useStrings()
  return (
    <section
      id="top"
      data-keep-clear
      className="wrapper mt-4 grid place-items-center gap-x-10 rounded-[1.25rem] border border-line bg-button px-5 py-6 text-center shadow-lg shadow-ink/10 md:mt-7 md:aspect-9/5 md:max-w-225 md:grid-cols-[1fr_auto] md:content-center md:justify-items-stretch md:px-14 md:py-8 md:text-left"
      aria-labelledby="hero-title"
    >
      <div>
        {/* The role in an outlined pill, the size of the header buttons, with the unicorn. */}
        <p className="mx-auto flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-label py-1 pr-3 pl-1.5 text-[0.7rem] font-bold tracking-wider whitespace-nowrap text-accent uppercase min-[400px]:pr-4 min-[400px]:text-xs sm:text-sm sm:tracking-widest md:mx-0">
          <img className="size-7 object-contain" src={unicorn} alt="" width={28} height={28} />
          <span>
            {t.profile.role}
            {t.profile.roleNote && (
              <span className="font-semibold opacity-75"> · {t.profile.roleNote}</span>
            )}
          </span>
        </p>
        <h1
          id="hero-title"
          className="mx-auto mt-4 mb-1 w-fit text-mane text-[clamp(2.5rem,7vw,4.75rem)] leading-[1.1] font-bold tracking-tight md:mx-0"
        >
          {t.profile.name}
        </h1>
        {/* The intro as a dictionary entry: the nickname, how it sounds and what kind of word it
            is, then the numbered meanings and a cross-reference. */}
        <p className="mb-3 text-[clamp(1.1rem,2.4vw,1.4rem)] text-muted">
          <span className="sr-only">{t.hero.alsoCalled}</span>
          <strong className="font-bold text-ink">{profile.nickname}</strong> {profile.pronunciation}{' '}
          <em className="font-serif">{t.hero.noun}</em>
        </p>
        <ol className="mx-auto max-w-150 list-decimal space-y-1 pl-6 text-left text-[clamp(1rem,2vw,1.15rem)] leading-snug text-pretty text-muted marker:font-bold marker:text-accent md:mx-0">
          {t.profile.definitions.map((definition) => (
            <li key={definition}>{definition}</li>
          ))}
        </ol>
        {/* Left-aligned under the list's text, like a dictionary entry. */}
        <p className="mx-auto mt-2.5 mb-0 max-w-150 pl-6 text-left text-[0.95rem] text-muted md:mx-0">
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

      {/* My photo in a round frame of the rainbow mane. From md it sits at a fixed height, the same
          as the sponsor page's photo, so switching between the pages does not jump. */}
      <div className="order-first mb-6 rounded-full bg-mane p-1 shadow-xl shadow-ink/15 md:order-none md:mt-22 md:mb-0 md:self-start">
        <img
          className="block aspect-square w-34 rounded-full object-cover sm:w-40 md:w-[clamp(10rem,19vw,14rem)]"
          src={portrait}
          alt={t.profile.name}
          width={640}
          height={640}
        />
      </div>
    </section>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
