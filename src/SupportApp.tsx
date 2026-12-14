import { type KeyboardEvent, useId, useRef, useState } from 'react'
import purpleUnicorn from './assets/purple-unicorn.webp'
import redUnicorn from './assets/red-unicorn.webp'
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
  sampleSponsors,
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

/**
 * The page's hero: the label pill, the title in the sunset's colours, then the intro as a
 * TypeScript function: its doc comment (TSDoc) tells about the parameter (me), what it returns
 * (time) and an example (a snippet of code that is the link), and the declaration closes it.
 */
function Intro() {
  const t = useStrings().support
  const tags = [
    { tag: '@param', name: 'rika', text: t.intro[0] },
    { tag: '@returns', name: '', text: t.intro[1] },
  ]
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
          className="mx-auto mt-4 mb-1 w-fit text-mane text-[clamp(2.5rem,7vw,4.75rem)] leading-[1.1] font-bold tracking-tight md:mx-0"
        >
          {t.title}
        </h1>
        {/* A function as an editor shows it: the doc comment (TSDoc) first, then the
            declaration with its types and body. The left rule stands for the comment's asterisks. */}
        <div className="mx-auto mt-2 max-w-150 text-left text-[clamp(1rem,2vw,1.15rem)] leading-snug text-muted md:mx-0">
          <p className="font-mono" aria-hidden="true">
            /**
          </p>
          <dl className="ml-1 space-y-2 border-l-2 border-muted/30 py-1 pl-3 text-pretty sm:pl-4">
            {tags.map(({ tag, name, text }) => (
              <div key={tag}>
                <dt className="font-mono text-[0.9em]">
                  <span className="font-bold text-accent">{tag}</span>{' '}
                  <span className="text-ink">{name}</span>
                </dt>
                <dd className="pl-4 sm:pl-6">{text}</dd>
              </div>
            ))}
            <div>
              <dt className="font-mono text-[0.9em] font-bold text-accent">@example</dt>
              <dd className="pl-4 sm:pl-6">
                {/* The button as a little code block: a TODO comment, then the call to the
                    function. */}
                <a
                  className="group mt-1 inline-block rounded-xl border border-accent/30 bg-card px-4 py-2 font-mono shadow-sm transition-colors hover:border-accent"
                  href={sponsorsUrl}
                  {...newTab}
                >
                  <span className="block text-[0.85em] text-muted">
                    {'// '}
                    {t.exampleNote}
                  </span>
                  <span className="block font-bold text-ink group-hover:text-accent">
                    sponsor(<span className="text-accent">rika</span>) ↗
                  </span>
                  <span className="sr-only"> – {t.button}</span>
                </a>
              </dd>
            </div>
          </dl>
          <p className="ml-1 font-mono" aria-hidden="true">
            */
          </p>
          {/* Breaks like formatted code on a phone, one parameter to a line. */}
          <pre className="font-mono text-[0.95em] font-bold text-ink">
            <code>
              <span className="text-accent">function</span> sponsor(
              <span className="block pl-[2ch] sm:inline sm:pl-0">
                rika<span className="text-accent">: Developer</span>
                <span className="sm:hidden">,</span>
              </span>
              )<span className="text-accent">: Time</span> {'{'}
              <span className="block pl-[2ch]">
                <span className="text-accent">return</span> rika.keepCoding()
              </span>
              {'}'}
            </code>
          </pre>
        </div>
      </div>

      {/* The unicorn with the red mane, framed like the portfolio's photo, the same size and in
          the same place, so switching pages does not jump. */}
      <div className="order-first mb-6 rounded-full bg-mane p-1 shadow-xl shadow-ink/15 md:order-none md:mt-22 md:mb-0 md:self-start">
        <img
          className="block aspect-square w-34 rounded-full object-cover sm:w-40 md:w-[clamp(10rem,19vw,14rem)]"
          src={redUnicorn}
          alt=""
          width={256}
          height={256}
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

/** The ring around a badge or a project's logo, in its rarity's colour. */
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

/**
 * A tier's badge in a ring of its rarity's colour. The picture is a touch larger than its circle,
 * so the rainbow ring drawn in the picture (for the GitHub profile) stays hidden.
 */
function Badge({ tier, className }: { tier: Tier; className: string }) {
  return (
    <span
      className={`block shrink-0 overflow-hidden rounded-full border-2 bg-card ${rarityRing[tier.rarity]} ${className}`}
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

/**
 * The picked tier in full, in a box of its rarity's colour: the rarity chip, the badge, the price
 * and the name, the line to smile at, what the sponsor gets, and the button to that tier on GitHub.
 */
function TierDetail({ tier: data, id }: { tier: Tier; id?: string }) {
  const t = useStrings().support
  const tier = useLocalTier(data)
  const level = data.rarity
  return (
    <div
      id={id}
      className={`relative flex flex-col gap-3 rounded-2xl border p-5 shadow-lg ${rarityCard[level]}`}
    >
      <p
        className={`absolute top-3 right-3 rounded-full border px-2 py-px text-[0.6rem] font-semibold tracking-widest uppercase ${rarityChip[level]}`}
      >
        {t.rarity[level]}
      </p>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Badge tier={data} className="size-24" />
          {isGolden(data) && (
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-gold px-2 py-px text-[0.65rem] font-semibold whitespace-nowrap text-midnight shadow-sm">
              VIP
            </span>
          )}
        </div>
        <div>
          <p className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-3xl font-extrabold tracking-tight text-accent tabular-nums">
              ${tier.amount}
            </span>
            <span className="text-sm text-muted">{tier.oneTime ? t.once : t.perMonth}</span>
          </p>
          <h4 className="text-xl leading-tight font-bold tracking-tight">{tier.name}</h4>
        </div>
      </div>
      <p className="text-muted italic">{tier.tagline}</p>
      <ul className="flex flex-col gap-1.5">
        {tier.rewards.map((reward) => (
          <li key={reward} className="flex gap-2 leading-snug">
            <span aria-hidden="true" className={rarityStar[level]}>
              ✦
            </span>
            <span>{reward}</span>
          </li>
        ))}
      </ul>
      <a
        className={`${button.primary} mt-1 self-start px-5 py-2.5 text-base`}
        href={tierUrl(data)}
        aria-label={t.choose(tier.name)}
        {...newTab}
      >
        <HeartIcon className="text-label" />
        {t.button}
      </a>
    </div>
  )
}

/** The glow around the picked row of the list, in its rarity's colour. */
const rarityPicked: Record<Rarity, string> = {
  common: 'ring-slate-400 shadow-slate-400/40',
  uncommon: 'ring-emerald-500 shadow-emerald-500/40',
  rare: 'ring-sky-500 shadow-sky-500/40',
  epic: 'ring-violet-500 shadow-violet-500/40',
  legendary: 'ring-gold shadow-gold/50',
}

/**
 * A tier in the list, like an item in a game's inventory: a slot in its rarity's colour with the
 * badge, the name, the rarity under it and the price. The picked one glows, and its details open
 * beside the list (the arrow points there).
 */
function TierRow({
  tier: data,
  picked,
  controls,
  onPick,
}: {
  tier: Tier
  picked: boolean
  controls: string
  onPick: () => void
}) {
  const t = useStrings().support
  const tier = useLocalTier(data)
  return (
    <button
      type="button"
      aria-expanded={picked}
      aria-controls={controls}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-2.5 py-2 text-left transition-[translate,box-shadow] duration-200 motion-reduce:transition-none ${rarityCard[data.rarity]} ${
        picked
          ? `shadow-lg ring-2 ${rarityPicked[data.rarity]}`
          : 'hover:translate-x-1 hover:shadow-md'
      }`}
      onClick={onPick}
    >
      <Badge tier={data} className="size-12" />
      <span className="grid min-w-0 flex-1">
        <span className="truncate font-semibold">{tier.name}</span>
        <span
          className={`text-[0.65rem] font-semibold tracking-widest uppercase ${rarityChip[data.rarity]}`}
        >
          {t.rarity[data.rarity]}
        </span>
      </span>
      <span className="whitespace-nowrap">
        <span className="font-extrabold text-accent tabular-nums">${tier.amount}</span>{' '}
        <span className="text-xs text-muted">{tier.oneTime ? t.once : t.perMonth}</span>
      </span>
      {/* Where the details open: beside the list on wide screens, under the row on phones. */}
      <span
        aria-hidden="true"
        className={`text-lg transition-transform motion-reduce:transition-none ${rarityStar[data.rarity]} ${
          picked ? 'rotate-90 lg:translate-x-0.5 lg:rotate-0' : 'opacity-50'
        }`}
      >
        ›
      </span>
    </button>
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
 * keys move between the two. Each group is a short list of names; the picked one opens beside it
 * in a box with everything about it (on phones and tablets, right under its name).
 */
function Tiers() {
  const t = useStrings().support
  const [group, setGroup] = useState<Group>('monthly')
  const [picked, setPicked] = useState<Record<Group, string>>({
    monthly: tierKey(groupTiers('monthly')[0]),
    oneTime: tierKey(groupTiers('oneTime')[0]),
  })
  const id = useId()
  const tabs = useRef<Record<Group, HTMLButtonElement | null>>({ monthly: null, oneTime: null })
  const shown = groupTiers(group)
  const current = shown.find((tier) => tierKey(tier) === picked[group]) ?? shown[0]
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
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-${group}`}
        className="grid gap-4 lg:grid-cols-[minmax(0,22rem)_1fr] lg:items-start"
      >
        <ul className="flex flex-col gap-2">
          {shown.map((tier) => {
            const key = tierKey(tier)
            const isPicked = key === tierKey(current)
            return (
              <li key={key}>
                <TierRow
                  tier={tier}
                  picked={isPicked}
                  controls={`${id}-detail`}
                  onPick={() => setPicked({ ...picked, [group]: key })}
                />
                {/* On phones and tablets the details open right under the name. */}
                {isPicked && (
                  <div className="mt-2 mb-3 lg:hidden">
                    <TierDetail tier={tier} />
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        <div className="hidden lg:sticky lg:top-24 lg:block">
          <TierDetail tier={current} id={`${id}-detail`} />
        </div>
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
                className="flex items-center gap-2 rounded-full border border-gold bg-card py-1.5 pr-4 pl-2 font-semibold transition-colors hover:border-accent hover:text-accent"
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
        <div className="grid items-center gap-6 rounded-2xl border border-dashed border-gold bg-surface/25 p-6 md:grid-cols-[auto_1fr]">
          {/* A sample of a place on the wall, so a sponsor sees what they get: a photo, a name and a title of their own. */}
          <figure className="relative mx-auto flex w-56 flex-col items-center gap-2 rounded-2xl border border-gold bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-gold)_28%,var(--color-card)),var(--color-card)_70%)] p-5 text-center shadow-lg shadow-gold/30">
            <span className="absolute -top-3 rounded-full bg-gold px-3 py-0.5 text-[0.65rem] font-semibold tracking-widest text-midnight uppercase">
              {t.goldenSample}
            </span>
            {/* A touch larger than its circle, so the rainbow ring drawn in the picture stays
                under the gold one. */}
            <span className="block size-24 overflow-hidden rounded-full border-4 border-gold">
              <img
                className="size-full scale-[1.08] object-cover"
                src={purpleUnicorn}
                alt=""
                width={192}
                height={192}
              />
            </span>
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

/** Everyone who has ever sponsored me, with the mark of their tier; until the first, a sample. */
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
        <div className="relative grid gap-4 rounded-2xl border border-dashed border-line bg-surface/25 p-5 pt-6 text-center">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ink px-3 py-0.5 text-[0.65rem] font-semibold tracking-widest text-surface uppercase">
            {t.goldenSample}
          </span>
          {/* How the list looks with names on it: my cats, each with the mark of a tier. */}
          <ul className="flex flex-wrap justify-center gap-2">
            {sampleSponsors.map((sponsor) => (
              <li
                key={sponsor.name}
                className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 font-medium"
              >
                <span aria-hidden="true">{sponsor.mark}</span>
                {sponsor.name}
                <span className="text-xs font-normal text-muted">· {sponsor.tier}</span>
              </li>
            ))}
          </ul>
          <p className={bodyText}>{t.sponsorsEmpty}</p>
        </div>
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
 * Which project belongs to which level, for the rewards: a row per level in its colour, the level's
 * name and joke on the left, its projects on the right as round logos, like the tier badges. Every
 * project opens live (or its code, without a live page).
 */
function ProjectLevels() {
  const t = useStrings().support
  const { language } = useLanguage()
  return (
    <Section id="levels" title={t.levelsTitle} subtitle={t.levelsSubtitle}>
      <ul className="flex flex-col gap-3">
        {levels.map((level) => {
          const text = language === 'hu' ? { ...level, ...levelsHu[level.id] } : level
          const color = levelRarity[level.id] ?? 'uncommon'
          const mine = projects.filter((project) => project.level === level.id)
          return (
            <li
              key={level.id}
              className={`grid gap-4 rounded-2xl border p-4 md:grid-cols-[10rem_1fr] md:items-center ${rarityCard[color]}`}
            >
              <div>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-xl font-bold tracking-tight">{text.title}</h4>
                  <span
                    className={`rounded-full border px-2 py-px text-[0.6rem] font-semibold tracking-widest uppercase tabular-nums ${rarityChip[color]}`}
                  >
                    {mine.length}
                  </span>
                </div>
                <p className="text-sm text-muted italic">{text.tagline}</p>
              </div>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-x-2 gap-y-3">
                {mine.map((project) => {
                  const href = project.live ?? project.repo ?? project.gitlab
                  const inner = (
                    <>
                      <span
                        aria-hidden="true"
                        className={`grid size-14 place-items-center rounded-full border-2 bg-card text-2xl shadow-sm transition-transform group-hover:scale-110 motion-reduce:transition-none ${rarityRing[color]}`}
                      >
                        {project.logo ?? '✦'}
                      </span>
                      <span
                        className="line-clamp-2 text-xs leading-tight font-medium"
                        title={project.title}
                      >
                        {project.shortTitle ?? project.title}
                      </span>
                    </>
                  )
                  const tile = 'group flex flex-col items-center gap-1.5 rounded-lg p-1 text-center'
                  return (
                    <li key={project.title}>
                      {href ? (
                        <a
                          className={`${tile} text-ink transition-colors hover:text-accent`}
                          href={href}
                          {...newTab}
                        >
                          {inner}
                        </a>
                      ) : (
                        <span className={`${tile} text-muted`}>{inner}</span>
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
