import { useEffect, useState } from 'react'
import unicorn from '../assets/unicorn.webp'
import { profile } from '../data/profile.ts'
import { useStrings } from '../i18n/language.tsx'
import { ContactButton } from './Contact.tsx'
import { ArrowUpIcon } from './icons.tsx'

/**
 * The sticky footer, the header's mirror image: the same height and glassy background, the rainbow
 * mane on top instead of below, the unicorn and two short lines on the left and, right under the
 * theme button, a round button back to the top. On phones it is slimmer: a smaller unicorn and the
 * two lines merged into one.
 *
 * It slides up only once the page is scrolled. At the top, a bar along the bottom edge would look
 * like the end of the page, above all on short screens; without it the content is cut by the edge
 * of the window, so it is clear there is more below. The up button would have nowhere to go there
 * anyway.
 */
export function Footer({ page = 'portfolio' }: { page?: 'portfolio' | 'support' }) {
  const year = new Date().getFullYear()
  const scrolled = useScrolled()
  const t = useStrings()

  return (
    <footer
      className={`sticky bottom-0 z-10 bg-page/85 text-muted backdrop-blur-md transition-[translate,opacity,visibility] duration-300 motion-reduce:transition-none ${scrolled ? '' : 'invisible translate-y-full opacity-0'}`}
    >
      <div aria-hidden="true" className="h-0.5 bg-mane sm:h-1" />
      <div
        data-wide={page === 'portfolio' ? true : undefined}
        className="wrapper flex min-h-10 items-center justify-between gap-3 sm:min-h-16"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            className="h-8 w-auto shrink-0 sm:h-12"
            src={unicorn}
            alt=""
            width={40}
            height={48}
          />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs sm:text-sm">
              {t.footer.codingSince(profile.codingSince)}
              <span className="sm:hidden"> · React + Vite</span>
            </p>
            <p className="hidden truncate text-xs sm:block">
              {t.footer.madeWith(year)}
              {/* The way to the support page; on the support page itself there is no need. */}
              {page === 'portfolio' && (
                <>
                  {' · '}
                  <a className="font-semibold text-accent hover:underline" href="./support/">
                    ♥ {t.header.sponsorTitle}
                  </a>
                </>
              )}
              {/* A way to write to me, on both pages, with the same window as the header's. */}
              {' · '}
              <ContactButton look="link" />
            </p>
          </div>
        </div>
        <a
          className="grid size-7 shrink-0 place-items-center rounded-full border border-line bg-button text-ink transition hover:border-accent hover:text-accent sm:size-9 sm:text-lg"
          href="#top"
          aria-label={t.backToTop}
          title={t.backToTop}
        >
          <ArrowUpIcon />
        </a>
      </div>
    </footer>
  )
}

/** Whether the page has been scrolled down past its first part. */
function useScrolled() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 300)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return scrolled
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
