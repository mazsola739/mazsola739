import { type ReactNode, useLayoutEffect, useRef } from 'react'
import type { Project } from '../data/projects.ts'
import { type TagIcon, tagIcons } from '../data/tagIcons.ts'
import { useStrings } from '../i18n/language.tsx'
import { cardButton } from './button.ts'
import { CardBlooms } from './garden/CardBlooms.tsx'
import { GitHubIcon, GitLabIcon, GlobeIcon } from './icons.tsx'
import { bodyText } from './text.ts'

/** A pill's icon in the pill's own colours: a logo, or an emoji, which the gradient turns into
 *  a one-colour silhouette; the two colour logo files in grey. */
function TagIconView({ icon }: { icon: TagIcon }) {
  if (icon.kind === 'emoji') {
    return (
      <span aria-hidden="true" className="text-[0.55rem] leading-none opacity-75 grayscale">
        {icon.emoji}
      </span>
    )
  }
  if (icon.kind === 'image')
    return <img src={icon.src} alt="" className="size-2.5 opacity-75 grayscale" />
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-2.5 shrink-0"
      fill="var(--pill-icon, var(--pill-from))"
    >
      <path d={icon.path} />
    </svg>
  )
}

/** The card's pills: the technologies with their icons, and the little joke slipped in among
 *  them at a spot that looks random but stays put (picked from the title). */
function pillsOf(project: Project) {
  const pills: { label: string; icon?: TagIcon; fun?: boolean }[] = project.tags.map((tag) => ({
    label: tag,
    icon: tagIcons[tag],
  }))
  if (project.fun) {
    let hash = 0
    for (const ch of project.title) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
    pills.splice(hash % (pills.length + 1), 0, { label: project.fun, fun: true })
  }
  return pills
}

/** Marks the skills that end a line (the next one wrapped below), so their dot can hide. The
 *  dot keeps its room, only turns invisible, so hiding it never changes where the lines break. */
function useLineEnds() {
  const list = useRef<HTMLUListElement>(null)
  useLayoutEffect(() => {
    const ul = list.current
    if (!ul) return
    const mark = () => {
      const items = [...ul.children] as HTMLElement[]
      items.forEach((li, i) => {
        const next = items[i + 1]
        li.toggleAttribute('data-line-end', !!next && next.offsetTop > li.offsetTop)
      })
    }
    mark()
    const observer = new ResizeObserver(mark)
    observer.observe(ul)
    return () => observer.disconnect()
  }, [])
  return list
}

/** The buttons sit above the card's cover link, so each opens on its own and lights up alone. */
const aboveCover = 'relative z-1'

/**
 * A project: screenshot, year, title, description, tags and links. Tapping or clicking anywhere
 * on the card opens the live site (or the code, when there is no live site), in a new tab.
 *
 * The screenshot on top, below it the year and the links on one row, then the title, the whole
 * description and the tags. Cards side by side in a row are the same height.
 *
 * A card under construction says so beside its title, and opens like any other.
 */
export function ProjectCard({ project }: { project: Project }) {
  const main = project.live ? 'live' : 'repo'
  const t = useStrings().card
  const skills = useLineEnds()
  const building = project.underConstruction === true
  /** A round link button at the bottom of the card. */
  const link = (href: string, className: string, title: string, label: string, icon: ReactNode) => (
    <a
      className={`${className} ${aboveCover}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      title={title}
    >
      {icon}
      <span className="sr-only">{label}</span>
    </a>
  )
  return (
    // On phones the cards sit in a swipeable row (see Projects): fixed width, snapping into place.
    <div className="relative flex w-[min(85%,22rem)] shrink-0 snap-start md:w-auto">
      <article className="relative flex flex-1 cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[scale,border-color,box-shadow] duration-200 hover:border-accent/60 hover:shadow-lg hover:shadow-ink/10 active:scale-[0.98] motion-reduce:transition-none">
        {project.image && (
          <div className="overflow-hidden border-b border-line">
            <img
              className="aspect-16/10 w-full object-cover object-top"
              src={project.image}
              alt={t.screenshot(project.title)}
              loading="lazy"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
          {/* The year and the links share the top row: the links stay at hand without a row of
              their own, and the text below gets the room. */}
          <div className="flex min-h-9 shrink-0 items-center justify-between gap-3">
            <p className="text-xs font-semibold text-muted">{project.year}</p>
            {(project.live || project.repo || project.gitlab) && (
              <p className="flex shrink-0 gap-2">
                {project.live &&
                  link(
                    project.live,
                    cardButton.primary,
                    t.liveTitle,
                    t.liveOf(project.title),
                    <GlobeIcon />,
                  )}
                {project.repo &&
                  link(
                    project.repo,
                    main === 'repo' ? cardButton.primary : cardButton.secondary,
                    t.codeTitle,
                    t.codeOf(project.title),
                    <GitHubIcon />,
                  )}
                {project.gitlab &&
                  link(
                    project.gitlab,
                    cardButton.secondary,
                    t.gitlabTitle,
                    t.gitlabOf(project.title),
                    <GitLabIcon />,
                  )}
              </p>
            )}
          </div>
          {/* A card under construction says so beside its title. */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h4 className="text-lg leading-tight font-bold tracking-tight">{project.title}</h4>
            {building && (
              <span className="rounded-full px-2 py-px text-[0.65rem] font-semibold whitespace-nowrap pill">
                {t.underConstructionLabel}
              </span>
            )}
          </div>
          <p className={`text-pretty ${bodyText}`}>{project.description}</p>
          {/* The card's foot, always at the bottom, so the pills of cards side by side line up.
              The little joke hides among the technologies, in bold, at a spot of its own; a dot
              in the same colours parts each from the next. */}
          {(project.tags.length > 0 || project.fun) && (
            <ul
              ref={skills}
              data-band
              className="-mx-4 mt-auto -mb-4 flex flex-wrap gap-y-1 px-4 pt-3 pb-4 card-band sm:-mx-5 sm:-mb-5 sm:px-5 sm:pb-4"
              aria-label={t.technologies}
            >
              {pillsOf(project).map((pill) => (
                <li
                  key={pill.label}
                  data-pill
                  className={`inline-flex items-center gap-1 pill-ink text-[0.65rem] leading-normal not-last:after:mx-2 not-last:after:font-extrabold not-last:after:content-['·'] data-line-end:after:invisible ${pill.fun ? 'font-extrabold' : ''}`}
                >
                  {pill.icon && <TagIconView icon={pill.icon} />}
                  {pill.label}
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Clicking anywhere else on the card opens the main link too. This cover is a link of
            its own, hidden from screen readers and the keyboard (the buttons are there), so
            hovering the card doesn't light up the button. */}
        {/* biome-ignore lint/a11y/useAnchorContent: a mouse-only duplicate of the button link */}
        <a
          className="absolute inset-0 rounded-2xl"
          href={project.live ?? project.repo}
          target="_blank"
          rel="noreferrer"
          aria-hidden="true"
          tabIndex={-1}
        />
      </article>
      <CardBlooms />
    </div>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
