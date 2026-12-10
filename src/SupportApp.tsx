import { type KeyboardEvent, useId, useRef, useState } from 'react'
import goldenSample from './assets/golden-sample.webp'

import roleUnicorn from './assets/unicorn.webp'
import { button } from './components/button.ts'
import { Footer } from './components/Footer.tsx'
import { FlowerField } from './components/garden/FlowerField.tsx'
import { Header } from './components/Header.tsx'
import { HeartIcon } from './components/icons.tsx'
import { Section } from './components/Section.tsx'
import { bodyText } from './components/text.ts'
import { levelsHu } from './data/projects.hu.ts'
import { levels, projects } from './data/projects.ts'
import { tiersHu } from './data/sponsors.hu.ts'
import {
  goldenSponsors,
  isGolden,
  type Rarity,
  sponsors,
  sponsorsUrl,
  type Tier,
  tierKey,
  tiers,
  tierUrl,
} from './data/sponsors.ts'
import { useLanguage, useStrings } from './i18n/language.tsx'

/**
 * A tier's badge, by tierKey: public/tiers/7-monthly.webp and so on. They live in public, not in
 * src/assets, so their addresses stay the same from build to build: the tiers on the GitHub
 * Sponsors profile show them too. The path is relative to this page, which is support/.
 */
const badge = (tier: Tier) => `../tiers/${tierKey(tier)}.webp`

/** Every link that leaves the site opens in a new tab. */
const newTab = { target: '_blank', rel: 'noreferrer' } as const

/**
 * The support page: why sponsoring matters, the tiers of my GitHub Sponsors profile as cards, the
 * projects of each level, the wall of the Golden sponsors and a goodbye. Every tier leads to the
 * Sponsors profile, where the sponsor picks it (or an amount of their own). No trackers, no forms:
 * GitHub does the rest.
 */
export default function SupportApp() {
  const t = useStrings()
  return (
    <div className="relative isolate overflow-x-clip">
      <a
        className="absolute -top-16 left-4 z-30 rounded-lg bg-ink px-4 py-2 text-surface focus:top-4"
        href="#main"
      >
        {t.skipToContent}
      </a>
      <FlowerField />
      <Header page="support" />
      <main id="main">
        <Intro />
        <Tiers />
        <ProjectLevels />
        <GoldenWall />
        <SponsorsList />
        <Goodbye />
      </main>
      <Footer page="support" />
    </div>
  )
}

/** The big Sponsor button: the contact form's Send button, a size larger. */
function SponsorButton() {
  const t = useStrings().support
  return (
    <a className={`${button.primary} px-5 py-2.5 text-base`} href={sponsorsUrl} {...newTab}>
      <HeartIcon className="text-label" />
      {t.button}
    </a>
  )
}

/** The page's hero: the label pill, the title in the sunset's colours, why it matters, the button. */
function Intro() {
  const t = useStrings().support
  return (
    <section
      id="top"
      className="wrapper grid place-items-center gap-x-10 pt-6 text-center md:grid-cols-[1fr_auto] md:justify-items-stretch md:pt-[clamp(1.5rem,4vw,2.5rem)] md:text-left"
      aria-labelledby="support-title"
    >
      <div className="pb-6 md:pb-[clamp(1.5rem,4vw,2.5rem)]">
        <p className="mx-auto flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-label py-1 pr-3 pl-1.5 text-[0.7rem] font-bold tracking-wider whitespace-nowrap text-accent uppercase min-[400px]:pr-4 min-[400px]:text-xs sm:text-sm sm:tracking-widest md:mx-0">
          <img className="size-7 object-contain" src={roleUnicorn} alt="" width={28} height={28} />
          <span>
            {t.label}
            <span className="font-semibold opacity-75"> · {t.labelNote}</span>
          </span>
        </p>
        <h1
          id="support-title"
          className="mx-auto mt-4 mb-3 w-fit text-mane text-[clamp(2.5rem,7vw,4.75rem)] leading-[1.1] font-bold tracking-tight md:mx-0"
        >
          {t.title}
        </h1>
        <div className="mx-auto max-w-150 space-y-3 text-left text-[clamp(1rem,2vw,1.15rem)] leading-snug text-pretty text-muted md:mx-0">
          {t.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-6 flex flex-col items-center gap-2 md:items-start">
          <SponsorButton />
        </div>
      </div>

      {/* My red-haired "I'm a unicorn" photo, in the same frame and the same place as the
          portfolio's photo, so switching between the pages does not jump. */}
      <div className="order-first mb-6 rounded-full bg-mane p-1 shadow-xl shadow-ink/15 md:order-none md:mt-22 md:mb-0 md:self-start">
        <img
          className="block aspect-square w-34 rounded-full object-cover sm:w-40 md:w-[clamp(10rem,19vw,14rem)]"
          src={goldenSample}
          alt=""
          width={640}
          height={640}
        />
      </div>
    </section>
  )
}

/**
 * The colour of a card by its rarity, like gear in a game: grey, green, blue, purple and gold.
 */
const rarityCard: Record<Rarity, string> = {
  common:
    'border-slate-400/80 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-slate-400)_16%,var(--color-card)),var(--color-card)_70%)] hover:shadow-slate-400/30',
  uncommon:
    'border-emerald-500/70 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-emerald-500)_16%,var(--color-card)),var(--color-card)_70%)] hover:shadow-emerald-500/30',
  rare: 'border-sky-500/70 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-sky-500)_18%,var(--color-card)),var(--color-card)_70%)] hover:shadow-sky-500/30',
  epic: 'border-violet-500/80 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-violet-500)_20%,var(--color-card)),var(--color-card)_70%)] hover:shadow-violet-500/30',
  legendary:
    'border-gold bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-gold)_28%,var(--color-card)),var(--color-card)_70%)] shadow-gold/30 hover:shadow-gold/40',
}

/** The rarity label: a small chip in the card's colour, mixed with the ink so it reads in both themes. */
const rarityChip: Record<Rarity, string> = {
  common:
    'border-slate-400/70 text-[color-mix(in_oklab,var(--color-slate-500)_65%,var(--color-ink))]',
  uncommon:
    'border-emerald-500/60 text-[color-mix(in_oklab,var(--color-emerald-500)_65%,var(--color-ink))]',
  rare: 'border-sky-500/60 text-[color-mix(in_oklab,var(--color-sky-500)_65%,var(--color-ink))]',
  epic: 'border-violet-500/60 text-[color-mix(in_oklab,var(--color-violet-500)_65%,var(--color-ink))]',
  legendary: 'border-gold text-[color-mix(in_oklab,var(--color-gold)_55%,var(--color-ink))]',
}

const rarityStar: Record<Rarity, string> = {
  common: 'text-slate-400',
  uncommon: 'text-emerald-500',
  rare: 'text-sky-500',
  epic: 'text-violet-500',
  legendary: 'text-gold',
}

/** A tier in the visitor's language; without a Hungarian text, the English one. */
function useLocalTier(tier: Tier): Tier {
  const { language } = useLanguage()
  const hu = language === 'hu' ? tiersHu[tierKey(tier)] : undefined
  return hu ? { ...tier, ...hu } : tier
}

/**
 * A tier as a compact card, so the tiers take little scrolling: the badge with the price beside
 * it, the rarity chip in the corner, the name under them on a line of its own (so every card's
 * rows line up), then the line to smile at and what the sponsor gets. The whole card opens the Sponsors profile. The
 * gold tiers shine in gold, with a VIP chip.
 */
function TierCard({ tier: data }: { tier: Tier }) {
  const t = useStrings().support
  const tier = useLocalTier(data)
  const golden = isGolden(data)
  const level = data.rarity
  return (
    <li
      className={`relative flex flex-col gap-1.5 rounded-2xl border-2 p-3.5 transition-[scale,box-shadow] duration-200 hover:shadow-lg active:scale-[0.98] motion-reduce:transition-none ${rarityCard[level]}`}
    >
      <p
        className={`absolute top-2.5 right-2.5 rounded-full border px-1.5 py-px text-[0.55rem] font-semibold tracking-widest uppercase ${rarityChip[level]}`}
      >
        {t.rarity[level]}
      </p>
      <div className="flex items-center gap-2.5">
        <div className="relative shrink-0">
          <img
            className="size-14 rounded-full"
            src={badge(data)}
            alt=""
            width={256}
            height={256}
            loading="lazy"
          />
          {/* The gold tiers wear a VIP chip on the badge. */}
          {golden && (
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-gold px-2 py-px text-[0.65rem] font-semibold whitespace-nowrap text-midnight shadow-sm">
              VIP
            </span>
          )}
        </div>
        <p className="flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="text-2xl font-extrabold tracking-tight text-accent tabular-nums">
            ${tier.amount}
          </span>
          <span className="text-xs text-muted">{tier.oneTime ? t.once : t.perMonth}</span>
        </p>
      </div>
      {/* The name on a line of its own, the full width of the card: on one line on every card. */}
      <h4 className="mt-1 truncate leading-tight font-bold tracking-tight" title={tier.name}>
        {tier.name}
      </h4>
      <p className="text-xs leading-snug text-muted italic">{tier.tagline}</p>
      <ul className="flex flex-col gap-1">
        {tier.rewards.map((reward) => (
          <li key={reward} className="flex gap-1.5 text-[0.8rem] leading-snug text-muted">
            <span aria-hidden="true" className={rarityStar[level]}>
              ✦
            </span>
            <span>{reward}</span>
          </li>
        ))}
      </ul>
      {/* The whole card is the link; its name says which tier it is. */}
      <a
        className="absolute inset-0 rounded-2xl"
        href={tierUrl(data)}
        aria-label={t.choose(tier.name)}
        title={t.choose(tier.name)}
        {...newTab}
      />
    </li>
  )
}

/**
 * The tiers in a grid, every card the same size, in both groups: five in a row on wide screens,
 * as tall as the tallest monthly card. The seven one-time tiers sit five and two, the two
 * centred: on a ten-column grid every card spans two, and the sixth starts at the fourth column.
 */
const tierGrid = 'grid auto-rows-fr gap-3 sm:grid-cols-2 lg:auto-rows-[minmax(16.25rem,1fr)]'
const tierColumns: Record<Group, string> = {
  monthly: 'lg:grid-cols-5',
  oneTime: 'lg:grid-cols-10 lg:*:col-span-2 lg:[&>:nth-child(6)]:col-start-4',
}

/** The two groups of tiers, in the order of the switch. */
const groups = ['monthly', 'oneTime'] as const
type Group = (typeof groups)[number]

/**
 * The tiers, one group at a time behind a Monthly | One time switch, like on the Sponsors profile
 * itself, so they take little scrolling. Monthly comes first: it is what keeps the work going. The
 * switch is a tab list: the arrow keys move between the two.
 */
function Tiers() {
  const t = useStrings().support
  const [group, setGroup] = useState<Group>('monthly')
  const id = useId()
  const tabs = useRef<Record<Group, HTMLButtonElement | null>>({ monthly: null, oneTime: null })
  const shown = tiers.filter((tier) => tier.oneTime === (group === 'oneTime'))
  const note = group === 'monthly' ? t.monthlyNote : t.oneTimeNote

  /** Left and right (and Home, End) move to the other tab and pick it. */
  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, Group> = {
      ArrowLeft: 'monthly',
      Home: 'monthly',
      ArrowRight: 'oneTime',
      End: 'oneTime',
    }
    const next = keys[event.key]
    if (!next) return
    event.preventDefault()
    setGroup(next)
    tabs.current[next]?.focus()
  }

  return (
    <Section id="tiers" title={t.tiersTitle}>
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <div
          role="tablist"
          aria-label={t.tiersTitle}
          className="inline-flex rounded-full border border-line bg-button p-1"
          onKeyDown={onKeyDown}
        >
          {groups.map((g) => {
            const selected = g === group
            return (
              <button
                key={g}
                ref={(el) => {
                  tabs.current[g] = el
                }}
                id={`${id}-${g}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  selected ? 'bg-ink text-surface' : 'text-ink hover:text-accent'
                }`}
                onClick={() => setGroup(g)}
              >
                {g === 'monthly' ? t.monthly : t.oneTime}
              </button>
            )
          })}
        </div>
        <p className="text-muted">{note}</p>
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${group}`}>
        <ul className={`${tierGrid} ${tierColumns[group]}`}>
          {shown.map((tier) => (
            <TierCard key={tierKey(tier)} tier={tier} />
          ))}
        </ul>
      </div>
      <p className="mt-6 text-center text-sm text-muted">{t.customAmount}</p>
    </Section>
  )
}

/** The Golden sponsors: their names (and logos) in gold, or a shiny empty spot until the first. */
function GoldenWall() {
  const t = useStrings().support
  return (
    <Section id="golden" title={t.goldenTitle} subtitle={t.goldenSubtitle}>
      {goldenSponsors.length > 0 ? (
        <ul className="flex flex-wrap gap-3">
          {goldenSponsors.map((sponsor) => (
            <li key={sponsor.href}>
              <a
                className="flex items-center gap-2 rounded-full border-2 border-gold bg-card py-1.5 pr-4 pl-2 font-semibold transition-colors hover:border-accent hover:text-accent"
                href={sponsor.href}
                {...newTab}
              >
                {sponsor.logo ? (
                  <img className="size-7 rounded-full" src={sponsor.logo} alt="" />
                ) : (
                  <span aria-hidden="true">✨🦄</span>
                )}
                {sponsor.name}
                {sponsor.title && (
                  <span className="text-sm font-normal text-muted">{sponsor.title}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid items-center gap-6 rounded-2xl border-2 border-dashed border-gold bg-surface/25 p-6 md:grid-cols-[auto_1fr]">
          {/* A sample of a place on the wall, so a sponsor sees what they get: a photo, a name and a title of their own. */}
          <figure className="relative mx-auto flex w-56 flex-col items-center gap-2 rounded-2xl border-2 border-gold bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-gold)_28%,var(--color-card)),var(--color-card)_70%)] p-5 text-center shadow-lg shadow-gold/30">
            <span className="absolute -top-3 rounded-full bg-gold px-3 py-0.5 text-[0.65rem] font-semibold tracking-widest text-midnight uppercase">
              {t.goldenSample}
            </span>
            <img
              className="size-24 rounded-full border-4 border-gold object-cover"
              src={goldenSample}
              alt=""
              width={192}
              height={192}
            />
            <figcaption className="grid gap-0.5">
              <span className="text-lg font-bold">{t.goldenSampleName}</span>
              <span className="text-sm text-muted">{t.goldenSampleTitle}</span>
            </figcaption>
          </figure>
          <div className="grid place-items-center gap-4 text-center text-[0.95rem] text-muted md:place-items-start md:text-left">
            <p className="max-w-120 text-pretty">{t.goldenEmpty}</p>
            <SponsorButton />
          </div>
        </div>
      )}
    </Section>
  )
}

/** Everyone who has ever sponsored me, with the mark of their tier; until the first, a spot for them. */
function SponsorsList() {
  const t = useStrings().support
  return (
    <Section id="sponsors" title={t.sponsorsTitle} subtitle={t.sponsorsSubtitle}>
      {sponsors.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {sponsors.map((sponsor) => (
            <li key={sponsor.href}>
              <a
                className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 font-medium transition-colors hover:border-accent hover:text-accent"
                href={sponsor.href}
                {...newTab}
              >
                {sponsor.mark && <span aria-hidden="true">{sponsor.mark}</span>}
                {sponsor.name}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p
          className={`rounded-2xl border-2 border-dashed border-line bg-surface/25 p-5 text-center ${bodyText}`}
        >
          {t.sponsorsEmpty}
        </p>
      )}
    </Section>
  )
}

/** Each level in its colour, like loot: Noob green, Junior blue, Medior purple, Raisin gold. */
const levelRarity: Record<number, Rarity> = {
  1: 'uncommon',
  2: 'rare',
  3: 'epic',
  4: 'legendary',
}

/**
 * Which project belongs to which level, for the rewards: a column per level in its colour, with
 * the level's joke on top and its projects as small cards with their screenshot. Every project
 * opens live (or its code, without a live page).
 */
function ProjectLevels() {
  const t = useStrings().support
  const { language } = useLanguage()
  return (
    <Section id="levels" title={t.levelsTitle} subtitle={t.levelsSubtitle}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {levels.map((level) => {
          const text = language === 'hu' ? { ...level, ...levelsHu[level.id] } : level
          const color = levelRarity[level.id] ?? 'uncommon'
          const mine = projects.filter((project) => project.level === level.id)
          return (
            <li
              key={level.id}
              className={`flex flex-col gap-3 rounded-2xl border-2 p-4 ${rarityCard[color]}`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-xl font-bold tracking-tight">{text.title}</h4>
                <span
                  className={`rounded-full border px-2 py-px text-[0.6rem] font-semibold tracking-widest uppercase tabular-nums ${rarityChip[color]}`}
                >
                  {mine.length}
                </span>
              </div>
              <p className="-mt-2 text-sm text-muted italic">{text.tagline}</p>
              <ul className="flex flex-col gap-1.5">
                {mine.map((project) => {
                  const href = project.live ?? project.repo ?? project.gitlab
                  const inner = (
                    <>
                      {project.image ? (
                        <img
                          className="h-8 w-12 shrink-0 rounded-md object-cover object-top"
                          src={project.image}
                          alt=""
                          loading="lazy"
                        />
                      ) : (
                        <span className="h-8 w-12 shrink-0 rounded-md bg-line/40" />
                      )}
                      <span
                        className="line-clamp-2 min-w-0 leading-tight font-medium"
                        title={project.title}
                      >
                        {project.shortTitle ?? project.title}
                      </span>
                    </>
                  )
                  return (
                    <li key={project.title}>
                      {href ? (
                        <a
                          className="flex items-center gap-2.5 rounded-lg p-1 text-sm text-ink transition-colors hover:bg-surface/50 hover:text-accent"
                          href={href}
                          {...newTab}
                        >
                          {inner}
                        </a>
                      ) : (
                        <span className="flex items-center gap-2.5 p-1 text-sm text-muted">
                          {inner}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

/** The goodbye under the last section: where every project is, and a thank-you. */
function Goodbye() {
  const t = useStrings().support
  return (
    <div className="wrapper pb-[clamp(1.5rem,4vw,2.5rem)]">
      <p className={`text-center ${bodyText}`}>
        <a
          className="font-semibold text-ink underline decoration-accent underline-offset-4 hover:text-accent"
          href="../"
        >
          {t.portfolio}
        </a>
      </p>
      <p className="mt-2 text-center font-semibold text-ink">{t.thanks} 🦄</p>
    </div>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
