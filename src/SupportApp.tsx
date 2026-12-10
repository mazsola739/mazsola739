import {
  type CSSProperties,
  type KeyboardEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import goldenSample from './assets/golden-sample.webp'
import unicorn from './assets/tiers/39-monthly.webp'
import roleUnicorn from './assets/unicorn.webp'
import { button } from './components/button.ts'
import { Footer } from './components/Footer.tsx'
import { FlowerField } from './components/garden/FlowerField.tsx'
import { Header } from './components/Header.tsx'
import { HeartIcon } from './components/icons.tsx'
import { ProjectCard } from './components/ProjectCard.tsx'
import { Section } from './components/Section.tsx'
import { bodyText } from './components/text.ts'
import { profile } from './data/profile.ts'
import { levelsHu, projectDescriptionsHu } from './data/projects.hu.ts'
import { levels, projects } from './data/projects.ts'
import { tiersHu } from './data/sponsors.hu.ts'
import {
  goldenSponsors,
  isGolden,
  type Rarity,
  rarity,
  sponsorsUrl,
  supportedProjects,
  type Tier,
  tierKey,
  tiers,
  tierUrl,
} from './data/sponsors.ts'
import { useLanguage, useStrings } from './i18n/language.tsx'

/** Each tier's badge, by tierKey: src/assets/tiers/7-monthly.webp and so on. */
const badges = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('./assets/tiers/*.webp', { eager: true, import: 'default' }),
  ).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, -'.webp'.length), url]),
)

/** Every link that leaves the site opens in a new tab. */
const newTab = { target: '_blank', rel: 'noreferrer' } as const

/**
 * The support page: why sponsoring matters, the tiers of my GitHub Sponsors profile as cards, the
 * wall of the Golden sponsors and the projects a sponsorship keeps going. Every tier leads to the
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
        <Supported />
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
      className="wrapper grid place-items-center gap-x-10 pt-6 text-center md:grid-cols-[1fr_auto] md:justify-items-stretch md:pt-10 md:text-left"
      aria-labelledby="support-title"
    >
      <div className="pb-6 md:pb-10">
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

      {/* The Unicorn tier's badge, where the portfolio has my photo. */}
      <img
        className="order-first mb-6 aspect-square w-34 rounded-full shadow-xl shadow-ink/15 sm:w-40 md:order-none md:mb-10 md:w-[clamp(10rem,19vw,14rem)]"
        src={unicorn}
        alt=""
        width={256}
        height={256}
      />
    </section>
  )
}

/** The colour of a card by its rarity: green, blue, purple and gold, like loot in a game. */
const rarityCard: Record<Rarity, string> = {
  common:
    'border-emerald-500/70 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-emerald-500)_16%,var(--color-card)),var(--color-card)_70%)] hover:shadow-emerald-500/30',
  rare: 'border-sky-500/70 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-sky-500)_18%,var(--color-card)),var(--color-card)_70%)] hover:shadow-sky-500/30',
  elite:
    'border-violet-500/80 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-violet-500)_20%,var(--color-card)),var(--color-card)_70%)] hover:shadow-violet-500/30',
  vip: 'border-gold bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-gold)_28%,var(--color-card)),var(--color-card)_70%)] shadow-gold/30 hover:shadow-gold/40',
}

/**
 * A tier's rarity colour on its card, as on the portfolio's project cards: the foot band in a
 * pastel of it (card-band reads --band-a and --band-b), the gold tiers with a gold outline too.
 */
const rarityBand: Record<Rarity, string> = {
  common: '[--band-a:var(--color-emerald-500)] [--band-b:var(--color-emerald-500)]',
  rare: '[--band-a:var(--color-sky-500)] [--band-b:var(--color-sky-500)]',
  elite: '[--band-a:var(--color-violet-500)] [--band-b:var(--color-violet-500)]',
  vip: '[--band-a:var(--color-gold)] [--band-b:var(--color-gold)] [--band-tint:30%] border-gold',
}

/** The rarity label: a small chip in the card's colour, mixed with the ink so it reads in both themes. */
const rarityChip: Record<Rarity, string> = {
  common:
    'border-emerald-500/60 text-[color-mix(in_oklab,var(--color-emerald-500)_65%,var(--color-ink))]',
  rare: 'border-sky-500/60 text-[color-mix(in_oklab,var(--color-sky-500)_65%,var(--color-ink))]',
  elite:
    'border-violet-500/60 text-[color-mix(in_oklab,var(--color-violet-500)_65%,var(--color-ink))]',
  vip: 'border-gold text-[color-mix(in_oklab,var(--color-gold)_55%,var(--color-ink))]',
}

const rarityStar: Record<Rarity, string> = {
  common: 'text-emerald-500',
  rare: 'text-sky-500',
  elite: 'text-violet-500',
  vip: 'text-gold',
}

/** A tier in the visitor's language; without a Hungarian text, the English one. */
function useLocalTier(tier: Tier): Tier {
  const { language } = useLanguage()
  const hu = language === 'hu' ? tiersHu[tierKey(tier)] : undefined
  return hu ? { ...tier, ...hu } : tier
}

/**
 * A tier as a card in the style of the portfolio's project cards: the badge (or the emoji,
 * without one) with the name and the price beside it, the rarity chip in the corner and the line
 * to smile at; what the sponsor gets on the foot band, in the rarity's colour. Every card in a row
 * is as tall as the others. The whole card opens the Sponsors profile; the gold tiers wear a VIP
 * chip on the badge.
 */
function TierCard({ tier: data }: { tier: Tier }) {
  const t = useStrings().support
  const tier = useLocalTier(data)
  const golden = isGolden(data)
  const level = rarity(data)
  return (
    <li
      className={`relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[scale,border-color,box-shadow] duration-200 hover:border-accent/60 hover:shadow-lg hover:shadow-ink/10 active:scale-[0.98] motion-reduce:transition-none ${rarityBand[level]}`}
    >
      <p
        className={`absolute top-3 right-3 rounded-full border px-1.5 py-px text-[0.55rem] font-semibold tracking-widest uppercase ${rarityChip[level]}`}
      >
        {t.rarity[level]}
      </p>
      <div className="flex flex-col gap-2.5 p-4">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            {badges[tierKey(data)] ? (
              <img
                className="size-14 rounded-full"
                src={badges[tierKey(data)]}
                alt=""
                width={256}
                height={256}
                loading="lazy"
              />
            ) : (
              <span aria-hidden="true" className="text-3xl leading-none">
                {tier.emoji}
              </span>
            )}
            {/* The gold tiers wear a VIP chip on the badge. */}
            {golden && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-gold px-2 py-px text-[0.65rem] font-semibold whitespace-nowrap text-midnight shadow-sm">
                VIP
              </span>
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-0.5 pt-3">
            <h4 className="text-lg leading-tight font-bold tracking-tight">{tier.name}</h4>
            <p className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-2xl font-extrabold tracking-tight text-accent tabular-nums">
                ${tier.amount}
              </span>
              <span className="text-xs text-muted">{tier.oneTime ? t.once : t.perMonth}</span>
            </p>
          </div>
        </div>
        <p className={`text-pretty italic ${bodyText}`}>{tier.tagline}</p>
      </div>
      {/* The foot band: what the sponsor gets. */}
      <ul className="mt-auto flex flex-col gap-1 px-4 py-3 card-band">
        {tier.rewards.map((reward) => (
          <li key={reward} className="flex gap-1.5 text-[0.8rem] leading-snug text-ink">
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
 * The tiers in a grid, four in a row on wide screens, every card as wide and as tall as the
 * others.
 */
const tierGrid = 'grid auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-4'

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
        <ul className={tierGrid}>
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
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid items-center gap-6 rounded-2xl border-2 border-dashed border-gold bg-surface/25 p-6 md:grid-cols-[auto_1fr]">
          {/* A sample of a place on the wall, with me in it, so a sponsor sees what they get. */}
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
              <span className="text-lg font-bold">{profile.nickname}</span>
              <span className="text-sm text-muted">✨🦄 Golden Unicorn</span>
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

/**
 * The cards' foot bands all as tall as the tallest, as on the portfolio, so the skills sit on one
 * line from card to card. Measured again whenever the row changes size.
 */
function useEvenBands() {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const even = () => {
      const bands = [...el.querySelectorAll<HTMLElement>('[data-band]')]
      for (const band of bands) band.style.minHeight = ''
      const tallest = Math.max(0, ...bands.map((band) => band.offsetHeight))
      for (const band of bands) band.style.minHeight = `${tallest}px`
    }
    even()
    const observer = new ResizeObserver(even)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return root
}

/** Each level in its colour, like loot: Noob green, Junior blue, Medior purple, Raisin gold. */
const levelRarity: Record<number, Rarity> = { 1: 'common', 2: 'rare', 3: 'elite', 4: 'vip' }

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
          const color = levelRarity[level.id] ?? 'common'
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

/** The projects a sponsorship supports: the portfolio's own cards. */
function Supported() {
  const t = useStrings().support
  const { language } = useLanguage()
  const shown = supportedProjects
    .map((title) => projects.find((project) => project.title === title))
    .filter((project) => project !== undefined)
    .map((project) =>
      language === 'hu' && projectDescriptionsHu[project.title]
        ? { ...project, description: projectDescriptionsHu[project.title] }
        : project,
    )
  const cards = useEvenBands()
  return (
    <Section id="projects" title={t.projectsTitle} subtitle={t.projectsSubtitle}>
      {/* Phones: a row of cards to swipe through, as on the portfolio. From md: a grid. */}
      <div
        ref={cards}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto px-4 py-5 md:mx-0 md:grid md:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] md:overflow-visible md:p-0 lg:grid-cols-3 lg:gap-5"
      >
        {shown.map((project) => {
          // No timeline here: each card takes its own level's colour, as its band, skills,
          // buttons and joke would have on the portfolio.
          const rank = levels.findIndex((level) => level.id === project.level)
          const color = `var(--color-level-${rank + 1})`
          const vars = {
            '--band-a': color,
            '--band-b': color,
            '--pill-a': color,
            '--pill-b': color,
          }
          return (
            <div key={project.title} className="contents" style={vars as CSSProperties}>
              <ProjectCard project={project} />
            </div>
          )
        })}
      </div>
      <p className={`mt-8 text-center ${bodyText}`}>
        <a
          className="font-semibold text-ink underline decoration-accent underline-offset-4 hover:text-accent"
          href="../"
        >
          {t.portfolio}
        </a>
      </p>
      <p className="mt-2 text-center font-semibold text-ink">{t.thanks} 🦄</p>
    </Section>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
