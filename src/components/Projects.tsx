import { type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { levelsHu, projectDescriptionsHu } from '../data/projects.hu.ts'
import { type Level, levels, type Project, projects } from '../data/projects.ts'
import { type Language, useLanguage, useStrings } from '../i18n/language.tsx'
import { GrapesIcon, SproutIcon } from './icons.tsx'
import { ProjectCard } from './ProjectCard.tsx'
import { Section } from './Section.tsx'
import { bodyText } from './text.ts'

/**
 * Level colors from Noob up to Raisin, the sunset darkening into a wine-coloured raisin: orange,
 * pink, raspberry, wine. Each level's badge and its stretch of the line get its own, so the
 * colours stay the same whichever way the levels run.
 */
const LEVEL_COLORS = [
  'var(--color-level-1)',
  'var(--color-level-2)',
  'var(--color-level-3)',
  'var(--color-level-4)',
]
/** Text on the badge: white on every level colour. */
const BADGE_TEXT = ['text-white', 'text-white', 'text-white', 'text-white']

/** `rank` is the level's place from Noob up; its color follows it. */
const rankedLevels = levels.map((level, rank) => ({ level, rank }))

/**
 * The visitor can read the levels either way. By default the newest work comes first: Raisin on
 * top, the golden horn above the mane, then down to Noob, and in each level the newest project
 * first. The other way starts with my very first code and grows up to Raisin.
 */
type Order = 'raisin-first' | 'noob-first'

/**
 * A round button, the shape of the level badges, turns the order round. It sits at both ends of
 * the timeline, joined to it by the line: at the top in front of the subtitle, and at the bottom
 * after the last badge. It shows the picture of where the new order starts (a sprout for Noob,
 * grapes for Raisin); the text next to it ends in the words of what it does.
 */
const ORDERS: Record<Order, { texts: 'raisinFirst' | 'noobFirst'; icon: ReactNode; next: Order }> =
  {
    'raisin-first': { texts: 'raisinFirst', icon: <SproutIcon />, next: 'noob-first' },
    'noob-first': {
      texts: 'noobFirst',
      icon: <GrapesIcon className="fill-grape" />,
      next: 'raisin-first',
    },
  }

/** The texts of the switch in the visitor's language (i18n/en.ts, i18n/hu.ts). */
const useOrderTexts = (order: Order) => useStrings().projects.order[ORDERS[order].texts]

/** A level and a project in the visitor's language; without a Hungarian text, the English one. */
const localLevel = (level: Level, language: Language): Level =>
  language === 'hu' && levelsHu[level.id] ? { ...level, ...levelsHu[level.id] } : level

const localProject = (project: Project, language: Language): Project =>
  language === 'hu' && projectDescriptionsHu[project.title]
    ? { ...project, description: projectDescriptionsHu[project.title] }
    : project

/**
 * The switch with its text. `stop` is the line's colour where the button sits: the line runs
 * into it, and its border takes that colour. `atBottom` is the switch at the end of the line: it
 * has its own words, and the page stays where it is, so the visitor is still at the bottom, now
 * at the other end of the story.
 */
function OrderSwitch({
  order,
  onChange,
  text,
  stop,
  atBottom,
  className = '',
}: {
  order: Order
  onChange: (order: Order) => void
  text: string
  stop: string
  atBottom?: boolean
  className?: string
}) {
  const { icon, next } = ORDERS[order]
  const texts = useOrderTexts(order)
  const label = atBottom ? texts.bottomLabel : texts.label
  return (
    // On a phone there is no line to run into the button: the words come first, and the button
    // below them says what it does, so the small round button needs no sentence beside it.
    <div
      className={`flex flex-col items-start gap-2.5 md:flex-row md:items-center md:gap-3 ${className}`}
    >
      <button
        type="button"
        data-stop={stop}
        aria-label={label}
        title={label}
        className="relative order-2 flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-(--stop) bg-card px-4 text-lg text-ink ring-4 ring-page transition-colors hover:border-accent hover:text-accent md:order-none md:h-8 md:w-12 md:px-0"
        style={{ '--stop': stop } as CSSProperties}
        onClick={(event) => {
          if (!atBottom) return onChange(next)
          // The levels above swap places, so the button would move: the page follows it, and the
          // button stays under the visitor's finger.
          const button = event.currentTarget
          const before = button.getBoundingClientRect().top
          flushSync(() => onChange(next))
          window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: 'instant' })
        }}
      >
        <span aria-hidden="true">{icon}</span>
        <span aria-hidden="true" className="text-sm font-semibold md:hidden">
          {label}
        </span>
      </button>
      <p className={bodyText}>
        {text}
        <span className="hidden font-semibold text-ink md:inline">
          {' '}
          {/* A label that ends in an exclamation mark needs no full stop after it. */}
          {label}
          {/[.!?]$/.test(label) ? '' : '.'}
        </span>
      </p>
    </div>
  )
}

/** How far down the line a row of pills reaches with its right end, in pixels. */
const PILL_REACH = 700

/** 00, before Noob: the start, where nothing has happened yet. */
const START_COLOR = 'var(--color-level-0)'

/**
 * From md the levels form a timeline: the badges sit on one line that runs through the colours,
 * from badge to badge, and on to the badge at its end: 00, the start, below Noob when Raisin comes
 * first; ∞, still growing, below Raisin the other way round.
 * The line's gradient has a stop at every badge, so it is measured from the page (useTimeline).
 * The skill pills of the cards take the colour of the line at their height.
 */
function useTimeline(order: Order) {
  const box = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = box.current
    if (!root || !order) return
    const paint = () => {
      // Every card foot as tall as the tallest, then every card as tall as the tallest, all
      // over the page: each is measured at its own height first, then all get the largest.
      const evenOut = (items: HTMLElement[]) => {
        for (const item of items) item.style.minHeight = ''
        const tallest = Math.max(0, ...items.map((item) => item.offsetHeight))
        for (const item of items) item.style.minHeight = `${tallest}px`
      }
      evenOut([...root.querySelectorAll<HTMLElement>('[data-band]')])
      evenOut([...root.querySelectorAll<HTMLElement>('article')])
      const top = root.getBoundingClientRect().top
      // Each stop is the middle of a badge (1rem below the top of its level); the hidden 00 on
      // phones is left out.
      const stops = [...root.querySelectorAll<HTMLElement>('[data-stop]')]
        .filter((el) => el.offsetParent !== null)
        .map((el) => ({
          y: el.getBoundingClientRect().top - top + 16,
          color: el.dataset.stop ?? START_COLOR,
        }))
        .sort((a, b) => a.y - b.y)
      if (stops.length === 0) return
      const first = stops[0].y
      const end = stops[stops.length - 1].y
      if (line.current) {
        line.current.style.top = `${first}px`
        line.current.style.height = `${end - first}px`
        line.current.style.backgroundImage = `linear-gradient(in oklch to bottom, ${stops
          .map((stop) => `${stop.color} ${stop.y - first}px`)
          .join(', ')})`
      }
      // The colour of the line at a height: a mix of the two badges' colours around it.
      const colorAt = (y: number) => {
        const next = stops.findIndex((stop) => stop.y > y)
        if (next === -1) return stops[stops.length - 1].color
        if (next === 0) return stops[0].color
        const a = stops[next - 1]
        const b = stops[next]
        const share = Math.round(((b.y - y) / (b.y - a.y)) * 100)
        return `color-mix(in oklch, ${a.color} ${share}%, ${b.color})`
      }
      for (const pill of root.querySelectorAll<HTMLElement>('[data-pill]')) {
        const rect = pill.getBoundingClientRect()
        // A card's row of pills runs, left to right, from the line's colour at its height to the
        // colour PILL_REACH further down; each pill shows its own piece of that change.
        const row = pill.parentElement?.getBoundingClientRect() ?? rect
        const y = rect.top + rect.height / 2 - top
        const at = (x: number) => colorAt(y + ((x - row.left) / row.width) * PILL_REACH)
        pill.style.setProperty('--pill-a', at(rect.left))
        pill.style.setProperty('--pill-b', at(rect.right))
      }
      // A card's foot band carries the same change, faintly, from its left edge to its right.
      for (const band of root.querySelectorAll<HTMLElement>('[data-band]')) {
        const rect = band.getBoundingClientRect()
        const y = rect.top + rect.height / 2 - top
        band.style.setProperty('--band-a', colorAt(y))
        band.style.setProperty('--band-b', colorAt(y + PILL_REACH))
        // The card's link buttons take the band's first colour too.
        band.closest('article')?.style.setProperty('--band-a', colorAt(y))
      }
    }
    paint()
    // Cards grow when their screenshots load, and the page reflows on resize.
    const observer = new ResizeObserver(paint)
    observer.observe(root)
    return () => observer.disconnect()
  }, [order])
  return { box, line }
}

/** ∞, after Raisin: the learning goes on. In Raisin's wine colour, where the line ends. */
const ENDLESS_COLOR = 'var(--color-level-4)'

/**
 * The badge at the end of the line, only on the timeline (from md). Raisin first: 00 in sunshine
 * yellow, the start before anything happened. Noob first: ∞ in wine, still growing.
 */
function EndBadge({ raisinFirst }: { raisinFirst: boolean }) {
  const color = raisinFirst ? START_COLOR : ENDLESS_COLOR
  return (
    <div aria-hidden="true" data-stop={color} className="mt-12 hidden md:block">
      <span
        className="relative inline-flex h-8 w-12 items-center justify-center rounded-full text-base font-semibold text-(color:--end-ink) tabular-nums ring-4 ring-page [text-shadow:0_1px_2px_var(--end-shadow)]"
        style={{ backgroundColor: color }}
      >
        {raisinFirst ? (
          '00'
        ) : (
          <span className="-translate-y-0.5 text-[1.65rem] leading-none">∞</span>
        )}
      </span>
    </div>
  )
}

export function Projects() {
  // Every visit starts with the newest work; the switch only turns it round for this visit.
  const [order, setOrder] = useState<Order>('raisin-first')
  const { language } = useLanguage()
  const t = useStrings().projects

  const raisinFirst = order === 'raisin-first'
  const shownLevels = raisinFirst ? [...rankedLevels].reverse() : rankedLevels
  const { subtitle, bottom } = useOrderTexts(order)
  const { box, line } = useTimeline(order)
  // The line starts where the story starts: in Raisin's wine when the newest work comes first, in
  // the sunshine yellow of 00 when it starts with Noob, mirroring the 00 at the bottom.
  const firstColor = raisinFirst
    ? LEVEL_COLORS[shownLevels[0].rank % LEVEL_COLORS.length]
    : START_COLOR
  const endColor = raisinFirst ? START_COLOR : ENDLESS_COLOR

  return (
    <Section id="projects" title={t.title}>
      <div ref={box} className="relative">
        <div
          ref={line}
          aria-hidden="true"
          className="absolute left-[calc(1.5rem-2px)] hidden w-1 rounded-full md:block"
        />
        <OrderSwitch
          className="-mt-4 mb-8 md:mb-12"
          order={order}
          onChange={setOrder}
          text={subtitle}
          stop={firstColor}
        />
        <ol className="grid gap-8 md:gap-12">
          {shownLevels.map(({ level: data, rank }) => {
            const level = localLevel(data, language)
            // The data lists the projects oldest first; newest first, they are turned round. Cards
            // under construction go to the end of their level, in the same order among themselves:
            // they don't open yet, so they shouldn't lead. Once opened, a card is back in its place.
            const inLevel = projects.filter((project) => project.level === level.id)
            const ordered = raisinFirst ? inLevel.reverse() : inLevel
            const items = [
              ...ordered.filter((project) => !project.underConstruction),
              ...ordered.filter((project) => project.underConstruction),
            ]
            const color = LEVEL_COLORS[rank % LEVEL_COLORS.length]
            return (
              <li
                key={level.id}
                data-stop={color}
                style={{ '--level': color } as CSSProperties}
                className="relative grid gap-1 md:grid-cols-[19rem_1fr] md:gap-8 min-[85rem]:grid-cols-4 min-[85rem]:gap-5"
              >
                {/* The column is as tall as the level and kept clear of the garden's flowers
                  (data-keep-clear), because the text slides down in it while scrolling. */}
                <div data-keep-clear>
                  {/* From md: badge on the left, the text next to it; stays in view while scrolling. */}
                  <div className="md:sticky md:top-24 md:grid md:grid-cols-[3rem_1fr] md:items-start md:gap-x-3">
                    <span
                      className={`inline-block w-12 rounded-full bg-(--level) py-1 text-center text-base font-semibold tabular-nums ring-4 ring-page ${BADGE_TEXT[rank % BADGE_TEXT.length]}`}
                    >
                      {String(level.id).padStart(2, '0')}
                    </span>
                    <h3 className="mt-1 flex flex-wrap items-baseline gap-x-2 md:mt-0.5">
                      <span className="text-2xl leading-tight font-bold tracking-tight">
                        {level.title}
                      </span>
                      {items.length > 0 && (
                        <span className="text-sm font-semibold text-muted">
                          {t.count(items.length)}
                        </span>
                      )}
                    </h3>
                    <p className="mt-0.5 mb-2 text-sm text-muted italic md:col-start-2">
                      {level.tagline}
                    </p>
                    <p className={`text-pretty md:col-start-2 ${bodyText}`}>{level.description}</p>
                  </div>
                </div>
                {/* Phones: a row of cards to swipe through, edge to edge, the next card peeking in
                  (the padding leaves room for the flowers on the card borders). From md: a grid,
                  where a lone card fills the row (auto-fit). From lg: two cards side by side, from 85rem three, each as wide as the level's column beside them. */}
                <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto px-4 py-5 md:mx-0 md:grid md:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] md:overflow-visible md:p-0 lg:grid-cols-2 lg:gap-5 min-[85rem]:col-span-3 min-[85rem]:grid-cols-3">
                  {items.length > 0 ? (
                    items.map((project) => (
                      <ProjectCard key={project.title} project={localProject(project, language)} />
                    ))
                  ) : (
                    <div className="grid min-h-32 w-full shrink-0 place-items-center rounded-2xl border border-dashed border-line bg-surface/25 p-6 text-center text-[0.95rem] text-muted">
                      {t.comingSoon}
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
        <EndBadge raisinFirst={raisinFirst} />
        <OrderSwitch
          className="mt-8 md:mt-12"
          order={order}
          onChange={setOrder}
          text={bottom}
          stop={endColor}
          atBottom
        />
      </div>
    </Section>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
