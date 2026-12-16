import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from 'react'
import purpleUnicorn from './assets/purple-unicorn.webp'
import redUnicorn from './assets/red-unicorn.webp'
import roleUnicorn from './assets/unicorn.webp'
import { businessCard } from './components/businessCard.ts'
import { button } from './components/button.ts'
import { Footer } from './components/Footer.tsx'
import { FlowerField } from './components/garden/FlowerField.tsx'
import { Header } from './components/Header.tsx'
import { Section } from './components/Section.tsx'
import { bodyText } from './components/text.ts'
import { levelsHu } from './data/projects.hu.ts'
import { type Level, levels, type Project, projects } from './data/projects.ts'
import { tiersHu } from './data/sponsors.hu.ts'
import {
  goldenSponsors,
  isGolden,
  type Perks,
  type Rarity,
  sampleSponsors,
  sponsors,
  sponsorsUrl,
  type Tier,
  tierKey,
  tiers,
  tierUrl,
} from './data/sponsors.ts'
import { useLanguage, useStrings } from './i18n/language.tsx'

/** Raise it when a badge's picture is replaced, or browsers keep showing the old one. */
const badgeVersion = 4

/**
 * A tier's badge, by tierKey: public/tiers/7-monthly.webp and so on. They live in public, not in
 * src/assets, so their addresses stay the same from build to build: the tiers on the GitHub
 * Sponsors profile show them too. The path is relative to this page, which is support/.
 */
const badge = (tier: Tier) => `../tiers/${tierKey(tier)}.webp?v=${badgeVersion}`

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

/** The colours of the code in the intro, like an editor's, readable in both themes. */
const code = {
  keyword: 'text-accent',
  call: 'text-code-call',
  text: 'text-code-text',
  comment: 'text-muted italic',
}

/** A comment line of the intro's code. */
function Comment({ children }: { children: string }) {
  return <span className={code.comment}>{`// ${children}`}</span>
}

/** An awaited call, as a line of the intro's code. */
function Await({ name }: { name: string }) {
  return (
    <>
      <span className={code.keyword}>await</span> <span className={code.call}>{name}</span>
      {'();'}
    </>
  )
}

/**
 * The page's hero, on the same business card as the portfolio's: the label pill, the title in the sunset's colours, then the introduction as a
 * little JavaScript function and the button that runs it, which is the way to sponsor. Kept as
 * short as the portfolio's dictionary entry, so the two pages' heroes are the same height.
 */
function Intro() {
  const t = useStrings().support
  return (
    <section id="top" data-keep-clear className={businessCard.card} aria-labelledby="support-title">
      <div className={businessCard.body}>
        <h1
          id="support-title"
          className="mx-auto mb-1 w-fit text-mane text-[clamp(2.25rem,5vw,2.75rem)] leading-[1.1] font-bold tracking-tight md:mx-0"
        >
          {t.title}
        </h1>
        {/* Each child is one line; a long line wraps under its own indent. */}
        <pre className="mx-auto mt-3 w-fit max-w-full text-left font-['Cascadia_Code',ui-monospace,monospace] text-[clamp(0.7rem,3.4vw,0.875rem)] leading-[1.75] font-light whitespace-pre-wrap text-ink md:mx-0">
          <code className="font-[inherit]">
            <span className="mb-2 block">
              <span className={code.comment}>
                {'// '}
                <strong className={`font-normal not-italic ${code.text}`}>TODO:</strong>{' '}
                {t.code.todo}
              </span>
            </span>
            <span className="block">
              <span className={code.keyword}>async function</span>{' '}
              <span className={code.call}>sponsorRika</span>() {'{'}
            </span>
            <span className="block pl-[4ch]">
              <span className="block">
                <Await name={t.code.coffee} />
              </span>
              <span className="mt-2 block">
                <Comment>{t.code.you}</Comment>
              </span>
              <span className="block">
                <Await name={t.code.support} />
              </span>
              <span className="mt-2 block">
                <span className={code.keyword}>return</span>{' '}
                <span className={code.text}>'{t.code.result}'</span>
                {';'}
              </span>
            </span>
            <span className="block">{'}'}</span>
          </code>
        </pre>
        <a
          className={`${button.primary} mx-auto mt-auto px-5 py-2 text-base md:mx-0 md:self-start`}
          href={sponsorsUrl}
          {...newTab}
        >
          <span aria-hidden="true">{'▶\uFE0E'}</span>
          {t.code.run}
          <span className="sr-only"> – {t.button}</span>
        </a>
      </div>

      {/* The unicorn with the red mane, framed like the portfolio's photo, the same size and in
          the same place, so switching pages does not jump. The label sits under it. */}
      <div className={businessCard.photoColumn}>
        <div className={businessCard.photoFrame}>
          <img className={businessCard.photo} src={redUnicorn} alt="" width={256} height={256} />
        </div>
        <p className={businessCard.pill}>
          <img className="size-6 object-contain" src={roleUnicorn} alt="" width={24} height={24} />
          <span>
            {t.label}
            <span className="font-semibold opacity-75"> · {t.labelNote}</span>
          </span>
        </p>
      </div>
    </section>
  )
}

/**
 * The colour of a card by its rarity, like gear in a game: grey, green, blue, purple and gold.
 * Like the project cards on the front page: the card's own colour at the top, fading into the rarity's colour at the foot.
 */
const rarityCard: Record<Rarity, string> = {
  common:
    'border border-line card-fade [--band-a:var(--color-slate-400)] [--band-tint:52%] [--fade-start:12%]',
  uncommon:
    'border border-line card-fade [--band-a:var(--color-emerald-500)] [--band-tint:52%] [--fade-start:12%]',
  rare: 'border border-line card-fade [--band-a:var(--color-sky-500)] [--band-tint:52%] [--fade-start:12%]',
  epic: 'border border-line card-fade [--band-a:var(--color-violet-500)] [--band-tint:52%] [--fade-start:12%]',
  legendary:
    'border border-line card-fade [--band-a:var(--color-gold)] [--band-tint:52%] [--fade-start:12%]',
}

/** The rarity's name on the card, in its colour mixed with the ink so it reads in both themes. */
const rarityText: Record<Rarity, string> = {
  common: 'text-[color-mix(in_oklab,var(--color-slate-500)_55%,var(--color-ink))]',
  uncommon: 'text-[color-mix(in_oklab,var(--color-emerald-500)_55%,var(--color-ink))]',
  rare: 'text-[color-mix(in_oklab,var(--color-sky-500)_55%,var(--color-ink))]',
  epic: 'text-[color-mix(in_oklab,var(--color-violet-500)_55%,var(--color-ink))]',
  legendary: 'text-[color-mix(in_oklab,var(--color-gold)_50%,var(--color-ink))]',
}

/** The ring around a badge, in its rarity's colour. */
const rarityRing: Record<Rarity, string> = {
  common: 'border-slate-400',
  uncommon: 'border-emerald-500',
  rare: 'border-sky-500',
  epic: 'border-violet-500',
  legendary: 'border-gold',
}

/** A tier in the visitor's language; without a Hungarian text, the English one. */
function useLocalTier(tier: Tier): Tier {
  const { language } = useLanguage()
  const hu = language === 'hu' ? tiersHu[tierKey(tier)] : undefined
  return hu ? { ...tier, ...hu } : tier
}

/** Tiers whose picture has a cut-out twin: its horn (the duck's speech bubble) may poke out of the circle. */
const unicornStand = 'bottom-[2%] left-1/2 h-[96%]'
const popOut = new Map([
  ['39-monthly', { stand: unicornStand, clip: '[clip-path:inset(-100%_64%_75%_-100%)]' }],
  ['77-monthly', { stand: unicornStand, clip: '[clip-path:inset(-100%_64%_75%_-100%)]' }],
  [
    '3-monthly',
    { stand: 'bottom-[5%] left-[46%] h-[102%]', clip: '[clip-path:inset(-100%_62%_50%_-100%)]' },
  ],
])

/**
 * A tier's badge in a ring of its rarity's colour. The picture is a touch larger than its circle,
 * so the rainbow ring drawn in the picture (for the GitHub profile) stays hidden. Where there is
 * a cut-out twin, the unicorn stands in the circle with only its horn out over the rim: the
 * same picture twice, once clipped by the circle, once (its horn corner only) not clipped.
 */
function Badge({ tier, className }: { tier: Tier; className: string }) {
  const key = tierKey(tier)
  const poke = popOut.get(key)
  if (!poke) {
    return (
      <span
        className={`block overflow-hidden rounded-full bg-card ${rarityRing[tier.rarity]} ${className}`}
      >
        <img
          className="size-full scale-[1.14] object-cover"
          src={badge(tier)}
          alt=""
          width={256}
          height={256}
          loading="lazy"
        />
      </span>
    )
  }
  const src = `../tiers/${key}-pop.webp?v=${badgeVersion}`
  const unicorn = `absolute ${poke.stand} w-auto max-w-none -translate-x-1/2`
  return (
    <span
      className={`relative block shrink-0 ${className.replace(/\b(border|shadow-\S+)\s*/g, '')}`}
    >
      <span
        className={`absolute inset-0 overflow-hidden rounded-full border bg-card shadow-md shadow-ink/20 ${rarityRing[tier.rarity]}`}
      >
        <img className={unicorn} src={src} alt="" loading="lazy" />
      </span>
      <img className={`${unicorn} ${poke.clip}`} src={src} alt="" loading="lazy" />
    </span>
  )
}

/**
 * Cards side by side, like subscription plans, always in one row: where there is room they share
 * the width, where there is not, the row swipes.
 */
const planRow =
  '-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-5 lg:mx-0 lg:scroll-px-0 lg:px-0'

/** A card of that row. */
const planCard = 'w-60 shrink-0 snap-start lg:w-auto lg:min-w-40 lg:flex-1 lg:shrink'

/** One row of the tier cards: the perk it stands for, and what a tier's card says in it. */
type PerkRow = { key: string; has: boolean; label: string }

/** The rows a tier adds to the one before it; the first tier of a group lists all of its own. */
function newRows(rows: PerkRow[], before?: PerkRow[]) {
  return rows.filter(
    (row) => row.has && !before?.some((b) => b.key === row.key && b.has && b.label === row.label),
  )
}

/** Every row of a tier's card, in the order of the cards. */
function usePerkRows() {
  const t = useStrings().support.perks
  const { language } = useLanguage()
  const levelName = (id: number) =>
    (language === 'hu' ? levelsHu[id as keyof typeof levelsHu]?.title : undefined) ??
    levels.find((level) => level.id === id)?.title ??
    ''
  return (perks: Perks): PerkRow[] => [
    { key: 'list', has: true, label: t.list },
    {
      key: 'project',
      has: Boolean(perks.project),
      label: perks.project
        ? (perks.top ? t.projectTop : t.project)(levelName(perks.project))
        : t.anyProject,
    },
    { key: 'logo', has: Boolean(perks.logo), label: t.logo },
    { key: 'early', has: Boolean(perks.early), label: t.early },
    { key: 'thanks', has: Boolean(perks.thanks), label: t.thanks },
    { key: 'requests', has: Boolean(perks.requests), label: t.requests },
    { key: 'wall', has: Boolean(perks.wall), label: t.wall },
  ]
}

/**
 * A tier as a subscription plan in its rarity's colour: badge, rarity, name, price, the line to
 * smile at, then only what it adds to the tier before it, and the button to that tier.
 */
function TierPlan({ tier: data, rows, before }: { tier: Tier; rows: PerkRow[]; before?: Tier }) {
  const t = useStrings().support
  const { language } = useLanguage()
  const tier = useLocalTier(data)
  const beforeName =
    before && ((language === 'hu' && tiersHu[tierKey(before)]?.name) || before.name)
  const level = data.rarity
  return (
    <li
      className={`flex flex-col items-center gap-2 rounded-2xl px-3 py-5 text-center shadow-lg shadow-ink/10 ${planCard} ${rarityCard[level]}`}
    >
      <Badge tier={data} className="size-24 border shadow-md shadow-ink/20" />
      <p className={`mt-1 text-xs font-bold tracking-widest uppercase ${rarityText[level]}`}>
        {t.rarity[level]}
        {isGolden(data) && ' · VIP'}
      </p>
      <h4 className="text-xl leading-tight font-bold tracking-tight">{tier.name}</h4>
      <p className="flex flex-wrap items-baseline justify-center gap-x-1.5">
        <span className="text-4xl font-extrabold tracking-tight text-accent tabular-nums">
          ${tier.amount}
        </span>
        <span className="text-sm text-muted">{tier.oneTime ? t.once : t.perMonth}</span>
      </p>
      <p className="min-h-16 text-sm leading-snug text-pretty text-muted italic">{tier.tagline}</p>
      <ul className="mb-3 grid gap-2 self-stretch border-t border-ink/15 pt-3 text-left text-[0.95rem] leading-snug">
        {beforeName && (
          <li className="text-xs font-semibold tracking-wide text-muted uppercase">
            {rows.length > 0 ? t.plus(beforeName) : t.same(beforeName)}
          </li>
        )}
        {rows.map((row) => (
          <li key={row.key} className="flex gap-2">
            <span aria-hidden="true" className={`font-bold ${rarityText[level]}`}>
              ✓
            </span>
            <span className="sr-only">{t.included}: </span>
            {row.label}
          </li>
        ))}
      </ul>
      <a
        className={`${button.primary} mt-auto px-5 py-2 text-base`}
        href={tierUrl(data)}
        aria-label={t.choose(tier.name)}
        {...newTab}
      >
        {t.pick}
      </a>
    </li>
  )
}

/** The two groups of tiers, in the order of the switch. */
const groups = ['monthly', 'oneTime'] as const
type Group = (typeof groups)[number]

/** The tiers of a group, cheapest first, as on the Sponsors profile. */
const groupTiers = (group: Group) => tiers.filter((tier) => tier.oneTime === (group === 'oneTime'))

/**
 * The tiers, one group at a time behind a Monthly | One time switch, like on the Sponsors profile
 * itself. Monthly comes first: it is what keeps the work going. The switch is a tab list: the arrow
 * keys move between the two. Each group is a row of plans, with the same perks on every card.
 */
function Tiers() {
  const t = useStrings().support
  const [group, setGroup] = useState<Group>('monthly')
  const id = useId()
  const tabs = useRef<Record<Group, HTMLButtonElement | null>>({ monthly: null, oneTime: null })
  const shown = groupTiers(group)
  const perkRows = usePerkRows()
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
        <p className="text-muted">
          {note} {t.everyTier}
        </p>
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${group}`}>
        {/* Keyed by the group, so switching starts the row from its beginning. */}
        <ul key={group} className={planRow}>
          {shown.map((tier, index) => (
            <TierPlan
              key={tierKey(tier)}
              tier={tier}
              before={shown[index - 1]}
              rows={newRows(
                perkRows(tier.perks),
                index > 0 ? perkRows(shown[index - 1].perks) : undefined,
              )}
            />
          ))}
        </ul>
      </div>
      <p className={`mt-6 text-center ${bodyText}`}>{t.customAmount}</p>
    </Section>
  )
}

/**
 * The one card of both sponsor sections: a round picture, a heading and lines under it, on the
 * fading colour of a rarity.
 */
function NameCard({
  picture,
  rarity,
  heading,
  children,
}: {
  picture: string
  rarity: Rarity
  heading: string
  children: ReactNode
}) {
  return (
    <li
      className={`flex w-40 flex-col items-center gap-1.5 rounded-2xl px-3 py-5 text-center shadow-lg shadow-ink/10 sm:w-48 ${rarityCard[rarity]}`}
    >
      {/* A touch larger than its circle, so a ring drawn in the picture stays hidden. */}
      <span
        className={`block size-20 overflow-hidden rounded-full border bg-card ${rarityRing[rarity]}`}
      >
        <img
          className="size-full scale-[1.14] object-cover"
          src={picture}
          alt=""
          width={80}
          height={80}
          loading="lazy"
        />
      </span>
      <h4 className="leading-tight font-bold">{heading}</h4>
      {children}
    </li>
  )
}

/** The cards of a sponsor section, centred, under a "Sample" label while they are only samples. */
function NameCards({
  sample,
  waiting,
  children,
}: {
  sample: boolean
  waiting: string
  children: ReactNode
}) {
  const t = useStrings().support
  return (
    <div className="grid gap-5">
      {sample && (
        <p className="text-center text-[0.65rem] font-bold tracking-widest text-muted uppercase">
          {t.goldenSample}
        </p>
      )}
      <ul className="flex flex-wrap justify-center gap-3">{children}</ul>
      {sample && <p className={`mx-auto max-w-150 text-center ${bodyText}`}>{waiting}</p>}
    </div>
  )
}

/** A sponsor's name, linking to their page when there is one. */
function SponsorName({ name, href }: { name: string; href?: string }) {
  return href ? (
    <a className="transition-colors hover:text-accent" href={href} {...newTab}>
      {name}
    </a>
  ) : (
    name
  )
}

/** The Golden sponsors, each on a gold card with their own title; until the first, a sample. */
function GoldenWall() {
  const t = useStrings().support
  const sample = goldenSponsors.length === 0
  const golden = tiers.find((tier) => isGolden(tier)) as Tier
  return (
    <Section id="golden" title={t.goldenTitle} subtitle={t.goldenSubtitle}>
      <NameCards sample={sample} waiting={t.goldenEmpty}>
        {sample ? (
          <NameCard picture={purpleUnicorn} rarity="legendary" heading={t.goldenSampleName}>
            <p className={bodyText}>{t.goldenSampleTitle}</p>
          </NameCard>
        ) : (
          goldenSponsors.map((sponsor) => (
            <NameCard
              key={sponsor.href}
              picture={sponsor.logo ?? badge(golden)}
              rarity="legendary"
              heading={sponsor.name}
            >
              <p className="text-sm text-muted">
                <SponsorName name={sponsor.title ?? '✨🦄'} href={sponsor.href} />
              </p>
            </NameCard>
          ))
        )}
      </NameCards>
    </Section>
  )
}

/** The names of one tier under its badge and its name. */
function SponsorGroup({ tier, names }: { tier: Tier; names: { name: string; href?: string }[] }) {
  const local = useLocalTier(tier)
  return (
    <NameCard picture={badge(tier)} rarity={tier.rarity} heading={local.name}>
      <ul className="grid gap-0.5 text-muted">
        {names.map(({ name, href }) => (
          <li key={href ?? name}>
            <SponsorName name={name} href={href} />
          </li>
        ))}
      </ul>
    </NameCard>
  )
}

/**
 * Everyone who has ever sponsored me, grouped by tier: only the tiers with a name show. Until the
 * first sponsor, a sample with my cats.
 */
function SponsorsList() {
  const t = useStrings().support
  const sample = sponsors.length === 0
  const listed: { name: string; href?: string; tier?: string }[] = sample
    ? sampleSponsors
    : sponsors
  return (
    <Section id="sponsors" title={t.sponsorsTitle} subtitle={t.sponsorsSubtitle}>
      <NameCards sample={sample} waiting={t.sponsorsEmpty}>
        {tiers.map((tier) => {
          const names = listed.filter((sponsor) => sponsor.tier === tierKey(tier))
          return names.length > 0 && <SponsorGroup key={tierKey(tier)} tier={tier} names={names} />
        })}
      </NameCards>
    </Section>
  )
}

/** The projects' own drawings (src/assets/project-icons, named by the project's title). */
const projectIcons = import.meta.glob<string>('./assets/project-icons/*.webp', {
  eager: true,
  import: 'default',
})

const iconSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/['\u2019]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** A project's round badge on the level cards, like the tiers': its drawing in a ring, or its emoji until it has one. */
function ProjectIcon({ project, rarity }: { project: Project; rarity: Rarity }) {
  const src = projectIcons[`./assets/project-icons/${iconSlug(project.title)}.webp`]
  if (src) {
    return (
      <span
        aria-hidden="true"
        className={`grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border bg-card shadow-md shadow-ink/20 ${rarityRing[rarity]}`}
      >
        <img src={src} alt="" className="size-full object-contain p-[3px]" />
      </span>
    )
  }
  return (
    <span
      aria-hidden="true"
      className={`grid size-10 shrink-0 place-items-center rounded-full border bg-card text-xl ${rarityRing[rarity]}`}
    >
      {project.logo ?? '✦'}
    </span>
  )
}

/** Each level's look on this page: a tier colour for its card, and its numbered pill. */
const levelLook: Record<Level['id'], { rarity: Rarity; pill: string }> = {
  1: { rarity: 'uncommon', pill: 'bg-emerald-600 text-white' },
  2: { rarity: 'rare', pill: 'bg-sky-600 text-white' },
  3: { rarity: 'epic', pill: 'bg-violet-600 text-white' },
  4: { rarity: 'legendary', pill: 'bg-gold text-slate-900' },
}

/**
 * Which project belongs to which level, for the rewards: one card a level, like the plans above,
 * from Noob to Raisin, the newest project first. Every project opens live (or its code).
 */
function ProjectLevels() {
  const t = useStrings()
  const { language } = useLanguage()
  return (
    <Section id="levels" title={t.support.levelsTitle} subtitle={t.support.levelsSubtitle}>
      <ol className={planRow}>
        {levels.map((level) => {
          const text = language === 'hu' ? { ...level, ...levelsHu[level.id] } : level
          const inLevel = projects.filter((project) => project.level === level.id).reverse()
          const mine = [
            ...inLevel.filter((project) => !project.underConstruction),
            ...inLevel.filter((project) => project.underConstruction),
          ]
          const look = levelLook[level.id]
          return (
            <li
              key={level.id}
              className={`flex flex-col items-center rounded-2xl px-3 py-5 text-center shadow-lg shadow-ink/10 ${planCard} ${rarityCard[look.rarity]}`}
            >
              <span
                className={`inline-block w-12 rounded-full py-1 font-semibold tabular-nums ${look.pill}`}
              >
                {String(level.id).padStart(2, '0')}
              </span>
              <h4 className="mt-2 text-2xl font-bold tracking-tight">{text.title}</h4>
              <p className="min-h-10 text-sm leading-snug text-muted italic">{text.tagline}</p>
              <ul className="mt-3 grid gap-2 self-stretch border-t border-ink/15 pt-3 text-left">
                {mine.map((project) => {
                  const href = project.live ?? project.repo ?? project.gitlab
                  const inner = (
                    <>
                      <ProjectIcon project={project} rarity={look.rarity} />
                      <span className="text-sm leading-tight font-medium" title={project.title}>
                        {project.shortTitle ?? project.title}
                      </span>
                    </>
                  )
                  const row = 'flex items-center gap-2.5'
                  return (
                    <li key={project.title}>
                      {href ? (
                        <a
                          className={`${row} text-ink transition-colors hover:text-accent`}
                          href={href}
                          {...newTab}
                        >
                          {inner}
                        </a>
                      ) : (
                        <span className={`${row} text-muted`}>{inner}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ol>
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
