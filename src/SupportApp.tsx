import { type CSSProperties, type KeyboardEvent, useId, useRef, useState } from 'react'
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
 * The page's hero: the label pill, the title in the sunset's colours, then the introduction as a
 * little JavaScript function and the button that runs it, which is the way to sponsor. Kept as
 * short as the portfolio's dictionary entry, so the two pages' heroes are the same height.
 */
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
          className="mx-auto mt-4 mb-1 w-fit text-mane text-[clamp(2.5rem,7vw,4.75rem)] leading-[1.1] font-bold tracking-tight md:mx-0"
        >
          {t.title}
        </h1>
        {/* Each child is one line; a long line wraps under its own indent. */}
        <pre className="mx-auto mt-2 w-fit max-w-full text-left font-['Cascadia_Code',ui-monospace,monospace] text-[clamp(0.75rem,3.5vw,1.05rem)] leading-[1.6] whitespace-pre-wrap text-ink md:mx-0">
          <code className="font-[inherit]">
            <span className="block">
              <span className={code.keyword}>async function</span>{' '}
              <span className={code.call}>sponsorRika</span>() {'{'}
            </span>
            <span className="block pl-[2ch]">
              <span className="block">
                <Comment>{t.code.story}</Comment>
              </span>
              <span className="block">
                <span className={code.comment}>
                  {'// '}
                  <strong className={`not-italic ${code.text}`}>TODO:</strong> {t.code.todo}
                </span>
              </span>
              <span className="block">
                <Await name={t.code.coffee} />
              </span>
              <span className="block">
                <Await name={t.code.support} /> <Comment>{t.code.you}</Comment>
              </span>
              <span className="block">
                <span className={code.keyword}>return</span>{' '}
                <span className={code.text}>'{t.code.result}'</span>
                {';'}
              </span>
            </span>
            <span className="block">{'}'}</span>
          </code>
        </pre>
        <a className={`${button.primary} mt-3 px-5 py-2 text-base`} href={sponsorsUrl} {...newTab}>
          <span aria-hidden="true">{'▶\uFE0E'}</span>
          {t.code.run}
          <span className="sr-only"> – {t.button}</span>
        </a>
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
 * No frame: the colour fades down the card.
 */
const rarityCard: Record<Rarity, string> = {
  common:
    'bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-slate-400)_38%,var(--color-card)),var(--color-card)_85%)]',
  uncommon:
    'bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-emerald-500)_36%,var(--color-card)),var(--color-card)_85%)]',
  rare: 'bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-sky-500)_38%,var(--color-card)),var(--color-card)_85%)]',
  epic: 'bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-violet-500)_40%,var(--color-card)),var(--color-card)_85%)]',
  legendary:
    'bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-gold)_48%,var(--color-card)),var(--color-card)_85%)]',
}

/** The rarity's name on the card, in its colour mixed with the ink so it reads in both themes. */
const rarityText: Record<Rarity, string> = {
  common: 'text-[color-mix(in_oklab,var(--color-slate-500)_55%,var(--color-ink))]',
  uncommon: 'text-[color-mix(in_oklab,var(--color-emerald-500)_55%,var(--color-ink))]',
  rare: 'text-[color-mix(in_oklab,var(--color-sky-500)_55%,var(--color-ink))]',
  epic: 'text-[color-mix(in_oklab,var(--color-violet-500)_55%,var(--color-ink))]',
  legendary: 'text-[color-mix(in_oklab,var(--color-gold)_50%,var(--color-ink))]',
}

const rarityStar: Record<Rarity, string> = {
  common: 'text-slate-400',
  uncommon: 'text-emerald-500',
  rare: 'text-sky-500',
  epic: 'text-violet-500',
  legendary: 'text-gold',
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

/**
 * A tier's badge in a ring of its rarity's colour. The picture is a touch larger than its circle,
 * so the rainbow ring drawn in the picture (for the GitHub profile) stays hidden.
 */
function Badge({ tier, className }: { tier: Tier; className: string }) {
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

/**
 * The picked tier on one big card in its rarity's colour: the badge sitting on its upper edge,
 * then the rarity, the name, the price, the line to smile at, what the sponsor gets, and the
 * button to that tier on GitHub.
 */
function TierCard({ tier: data, id }: { tier: Tier; id: string }) {
  const t = useStrings().support
  const tier = useLocalTier(data)
  const level = data.rarity
  return (
    <div
      id={id}
      className={`mx-auto mt-16 flex max-w-md flex-col items-center gap-2 rounded-[2rem] px-6 pb-6 text-center shadow-xl shadow-ink/15 ${rarityCard[level]}`}
    >
      <Badge tier={data} className="-mt-14 size-32 border-4 shadow-lg shadow-ink/20" />
      <p className={`mt-1 text-xs font-bold tracking-widest uppercase ${rarityText[level]}`}>
        {t.rarity[level]}
        {isGolden(data) && ' · VIP'}
      </p>
      <h4 className="text-2xl leading-tight font-bold tracking-tight">{tier.name}</h4>
      <p className="flex items-baseline gap-1.5">
        <span className="text-4xl font-extrabold tracking-tight text-accent tabular-nums">
          ${tier.amount}
        </span>
        <span className="text-sm text-muted">{tier.oneTime ? t.once : t.perMonth}</span>
      </p>
      <p className="text-muted italic">{tier.tagline}</p>
      <ul className="my-1 flex flex-col gap-1.5">
        {tier.rewards.map((reward) => (
          <li key={reward} className="leading-snug text-pretty">
            <span aria-hidden="true" className={`mr-1.5 ${rarityStar[level]}`}>
              ✦
            </span>
            {reward}
          </li>
        ))}
      </ul>
      <a
        className={`${button.primary} mt-1 px-5 py-2.5 text-base`}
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

/** A tier in the row above the card: its badge and price; the picked one stands taller. */
function TierPick({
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
  const tier = useLocalTier(data)
  return (
    <button
      type="button"
      aria-pressed={picked}
      aria-controls={controls}
      aria-label={`${tier.name}, $${tier.amount}`}
      title={tier.name}
      className={`flex min-w-0 cursor-pointer flex-col items-center gap-1 transition-[translate,opacity,scale] duration-200 motion-reduce:transition-none ${
        picked ? 'scale-110' : 'opacity-60 hover:-translate-y-1 hover:opacity-100'
      }`}
      onClick={onPick}
    >
      <Badge tier={data} className="aspect-square w-full max-w-14 border-[3px]" />
      <span
        aria-hidden="true"
        className={`text-xs font-bold tabular-nums ${picked ? 'text-accent' : 'text-muted'}`}
      >
        ${tier.amount}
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
 * keys move between the two. Each group is a row of badges; the picked one fills the card below.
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
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${group}`}>
        <ul className="mx-auto mt-6 grid max-w-md auto-cols-fr grid-flow-col gap-2">
          {shown.map((tier) => {
            const key = tierKey(tier)
            return (
              <li key={key} className="grid min-w-0">
                <TierPick
                  tier={tier}
                  picked={key === tierKey(current)}
                  controls={`${id}-detail`}
                  onPick={() => setPicked({ ...picked, [group]: key })}
                />
              </li>
            )
          })}
        </ul>
        <TierCard tier={current} id={`${id}-detail`} />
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
        <div
          className={`flex flex-col items-center gap-5 rounded-[2rem] p-6 text-center shadow-xl shadow-gold/20 md:flex-row md:gap-8 md:p-8 md:text-left ${rarityCard.legendary}`}
        >
          {/* A sample of a place on the wall, so a sponsor sees what they get: a photo, a name and a title of their own. */}
          <figure className="flex shrink-0 flex-col items-center gap-2 text-center">
            {/* A touch larger than its circle, so the rainbow ring drawn in the picture stays
                under the gold one. */}
            <span className="block size-32 overflow-hidden rounded-full border-4 border-gold shadow-lg shadow-gold/40">
              <img
                className="size-full scale-[1.08] object-cover"
                src={purpleUnicorn}
                alt=""
                width={192}
                height={192}
              />
            </span>
            <figcaption className="grid gap-0.5">
              <span className="text-xl font-bold">{t.goldenSampleName}</span>
              <span className="text-sm text-muted">{t.goldenSampleTitle}</span>
              <span className="text-[0.65rem] font-bold tracking-widest text-muted uppercase">
                {t.goldenSample}
              </span>
            </figcaption>
          </figure>
          <div className="grid justify-items-center gap-4 text-muted md:justify-items-start">
            <p className="max-w-120 text-pretty">{t.goldenEmpty}</p>
            <SponsorButton />
          </div>
        </div>
      )}
    </Section>
  )
}

/** A name on the sponsors list: the mark of the tier in a circle, the name, and under it a note. */
function SponsorTile({ mark, name, note }: { mark?: string; name: string; note?: string }) {
  return (
    <span className="flex h-full flex-col items-center gap-1 rounded-3xl bg-card px-3 py-4 text-center shadow-md shadow-ink/10">
      <span
        aria-hidden="true"
        className="grid size-14 place-items-center rounded-full bg-ink/12 text-3xl"
      >
        {mark ?? '✦'}
      </span>
      <span className="font-bold">{name}</span>
      {note && <span className="text-xs text-muted">{note}</span>}
    </span>
  )
}

/** The sponsors in a grid of tiles. */
const sponsorGrid = 'grid grid-cols-2 gap-3 sm:grid-cols-4'

/** Everyone who has ever sponsored me, with the mark of their tier; until the first, a sample. */
function SponsorsList() {
  const t = useStrings().support
  return (
    <Section id="sponsors" title={t.sponsorsTitle} subtitle={t.sponsorsSubtitle}>
      {sponsors.length > 0 ? (
        <ul className={sponsorGrid}>
          {sponsors.map((sponsor) => (
            <li key={sponsor.href}>
              <a
                className="block h-full transition-[translate] hover:-translate-y-1 hover:text-accent motion-reduce:transition-none"
                href={sponsor.href}
                {...newTab}
              >
                <SponsorTile mark={sponsor.mark} name={sponsor.name} />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid gap-4">
          {/* How the list looks with names on it: my cats, each with the mark of a tier. */}
          <p className="text-[0.65rem] font-bold tracking-widest text-muted uppercase">
            {t.goldenSample}
          </p>
          <ul className={sponsorGrid}>
            {sampleSponsors.map((sponsor) => (
              <li key={sponsor.name}>
                <SponsorTile mark={sponsor.mark} name={sponsor.name} note={sponsor.tier} />
              </li>
            ))}
          </ul>
          <p className={`text-center ${bodyText}`}>{t.sponsorsEmpty}</p>
        </div>
      )}
    </Section>
  )
}

/**
 * Which project belongs to which level, for the rewards, the way the portfolio shows them: Raisin
 * on top, the newest first, each level with its numbered badge in its colour and its projects as
 * small screenshots (on phones a row to swipe through). Each opens live, or its code.
 */
function ProjectLevels() {
  const t = useStrings()
  const { language } = useLanguage()
  return (
    <Section id="levels" title={t.support.levelsTitle} subtitle={t.support.levelsSubtitle}>
      <ol className="grid gap-8">
        {[...levels].reverse().map((level) => {
          const text = language === 'hu' ? { ...level, ...levelsHu[level.id] } : level
          const inLevel = projects.filter((project) => project.level === level.id).reverse()
          const mine = [
            ...inLevel.filter((project) => !project.underConstruction),
            ...inLevel.filter((project) => project.underConstruction),
          ]
          return (
            <li
              key={level.id}
              style={{ '--level': `var(--color-level-${level.id})` } as CSSProperties}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="w-12 rounded-full bg-(--level) py-1 text-center font-semibold text-white tabular-nums">
                  {String(level.id).padStart(2, '0')}
                </span>
                <h4 className="text-2xl font-bold tracking-tight">{text.title}</h4>
                <span className="text-sm font-semibold text-muted">
                  {t.projects.count(mine.length)}
                </span>
                <p className="w-full text-sm text-muted italic">{text.tagline}</p>
              </div>
              <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-3 overflow-x-auto px-4 py-3 md:mx-0 md:grid md:grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] md:overflow-visible md:px-0">
                {mine.map((project) => {
                  const href = project.live ?? project.repo ?? project.gitlab
                  const title = project.shortTitle ?? project.title
                  const inner = (
                    <>
                      <span className="block aspect-video overflow-hidden rounded-2xl border-b-4 border-(--level) bg-card shadow-md shadow-ink/15">
                        {project.image && (
                          <img
                            className="size-full object-cover object-top"
                            src={project.image}
                            alt=""
                            loading="lazy"
                          />
                        )}
                      </span>
                      <span className="line-clamp-2 text-sm leading-tight font-semibold">
                        {title}
                      </span>
                    </>
                  )
                  const tile = 'flex flex-col gap-1.5 text-center'
                  return (
                    <li key={project.title} className="w-40 shrink-0 snap-start md:w-auto">
                      {href ? (
                        <a
                          className={`${tile} text-ink transition-[translate,color] hover:-translate-y-1 hover:text-accent motion-reduce:transition-none`}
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
