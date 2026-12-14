import portrait from '../assets/portrait.webp'
import { isExternal, profile } from '../data/profile.ts'
import { useStrings } from '../i18n/language.tsx'
import { headerButton, headerLabel } from './button.ts'
import { ContactButton } from './Contact.tsx'
import { CrownIcon, CvIcon, GemIcon, GridIcon, HeartIcon, LinkIcon, UsersIcon } from './icons.tsx'
import { LanguageToggle } from './LanguageToggle.tsx'
import { ThemeToggle } from './ThemeToggle.tsx'

/** The support page's sections in its menu, by their ids on the page, each with its icon. */
const supportSections = [
  { id: 'tiers', Icon: GemIcon },
  { id: 'levels', Icon: GridIcon },
  { id: 'golden', Icon: CrownIcon },
  { id: 'sponsors', Icon: UsersIcon },
] as const

/**
 * The sticky header: my photo and name on the left, so visitors still see who I am while they
 * scroll; on the right the CV, my links, the contact window, the language switch and the theme
 * button. On phones the header is slimmer and the buttons are icons only (their names are still
 * read out).
 *
 * `page` is the page it sits on. On the portfolio a heart leads to the support page; on the support
 * page the photo and the name lead back to the portfolio, and its sections take the place of the CV
 * and my links.
 */
export function Header({ page = 'portfolio' }: { page?: 'portfolio' | 'support' }) {
  const t = useStrings()
  const onSupport = page === 'support'
  return (
    <header className="sticky top-0 z-10 bg-page/85 backdrop-blur-md">
      <div
        data-wide={onSupport ? undefined : true}
        className="wrapper flex min-h-12 items-center justify-between gap-3 sm:min-h-16"
      >
        <a
          className="flex min-w-0 items-center gap-2.5"
          href={onSupport ? '../' : '#top'}
          title={onSupport ? t.header.homeTitle : undefined}
        >
          <span className="shrink-0 rounded-full bg-mane p-0.5">
            <img
              className="block size-7 rounded-full object-cover sm:size-9"
              src={portrait}
              alt=""
              width={72}
              height={72}
            />
          </span>
          <span className="grid min-w-0 leading-tight">
            <span className="truncate text-sm font-bold sm:text-base">{t.profile.name}</span>
            <span className="hidden truncate text-xs text-muted sm:block">
              {t.profile.role}
              {t.profile.roleNote && ` · ${t.profile.roleNote}`}
            </span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {onSupport &&
            supportSections.map(({ id, Icon }) => (
              <a key={id} className={headerButton} href={`#${id}`} title={t.header.supportNav[id]}>
                <Icon />
                <span className={headerLabel}>{t.header.supportNav[id]}</span>
              </a>
            ))}
          {!onSupport && profile.cv && (
            <a
              className={headerButton}
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              title={t.header.cvTitle}
            >
              <CvIcon />
              <span className={headerLabel}>{t.header.cvLabel}</span>
            </a>
          )}
          {!onSupport &&
            profile.links.map((link) => (
              <a
                key={link.href}
                className={headerButton}
                href={link.href}
                title={link.label}
                {...(isExternal(link.href) && { target: '_blank', rel: 'noreferrer' })}
              >
                <LinkIcon href={link.href} />
                <span className={headerLabel}>{link.label}</span>
              </a>
            ))}
          {!onSupport && (
            <a className={headerButton} href="./support/" title={t.header.sponsorTitle}>
              <HeartIcon className="text-accent" />
              <span className={headerLabel}>{t.header.sponsorTitle}</span>
            </a>
          )}
          <ContactButton />
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
      {/* The rainbow mane of the unicorn card, as the header's bottom edge. */}
      <div aria-hidden="true" className="h-0.5 bg-mane sm:h-1" />
    </header>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
