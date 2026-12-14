import { type ReactNode, useLayoutEffect, useRef } from 'react'
import type { Project } from '../data/projects.ts'
import { type TagIcon, tagIcons } from '../data/tagIcons.ts'
import { useStrings } from '../i18n/language.tsx'
import { cardLink } from './button.ts'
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
 * The screenshot on top with the links on its corner, below it the year over the title, the
 * whole description and the tags on a pale band. All cards on the page are the same height.
 *
 * A card under construction says so beside its title, and opens like any other.
 */
export function ProjectCard({ project }: { project: Project }) {
  const t = useStrings().card
  const skills = useLineEnds()
  const building = project.underConstruction === true
  /** A round link button on the card's screenshot. */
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
  /** The card's round link buttons: the site, the code on GitHub, the code on GitLab. */
  const links = (project.live || project.repo || project.gitlab) && (
    <>
      {project.live &&
        link(project.live, cardLink.primary, t.liveTitle, t.liveOf(project.title), <GlobeIcon />)}
      {project.repo &&
        link(
          project.repo,
          project.live ? cardLink.secondary : cardLink.primary,
          t.codeTitle,
          t.codeOf(project.title),
          <GitHubIcon />,
        )}
      {project.gitlab &&
        link(
          project.gitlab,
          cardLink.secondary,
          t.gitlabTitle,
          t.gitlabOf(project.title),
          <GitLabIcon />,
        )}
    </>
  )
  return (
    // On phones the cards sit in a swipeable row (see Projects): fixed width, snapping into place.
    <div className="relative flex w-[min(85%,22rem)] shrink-0 snap-start md:w-auto">
      <article className="relative flex flex-1 cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[scale,border-color,box-shadow] duration-200 hover:border-accent/60 hover:shadow-lg hover:shadow-ink/10 active:scale-[0.98] motion-reduce:transition-none">
        {/* The screenshot, wide and flat, with the years on its top right corner and the links on
            its bottom right corner: they stay at hand without a row of their own. A card without a
            screenshot keeps both above the title. */}
        {project.image && (
          <div className="relative overflow-hidden border-b border-line">
            <img
              className="aspect-2/1 w-full object-cover object-top"
              style={project.imageFocus ? { objectPosition: project.imageFocus } : undefined}
              src={project.image}
              alt={t.screenshot(project.title)}
              loading="lazy"
            />
            <p className="absolute top-3 right-3 rounded-full bg-white/85 px-2.5 py-0.5 text-xs font-bold text-[#2a2463] shadow-md backdrop-blur-sm">
              {project.year}
            </p>
            {links && <p className="absolute right-3 bottom-3 flex gap-2">{links}</p>}
          </div>
        )}
        <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-5">
          {!project.image && links && <p className="flex justify-end gap-2">{links}</p>}
          {/* Beside the title, as small pills, the little joke and whether it is under
              construction. Without a screenshot the years sit over the title in small letters. */}
          <div>
            {!project.image && <p className="text-xs font-semibold text-muted">{project.year}</p>}
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <h4 className="text-lg leading-tight font-bold tracking-tight">{project.title}</h4>
              {/* The joke in the card's own timeline colour, like its link buttons. */}
              {project.fun && (
                <span className="rounded-full px-2 py-px text-[0.65rem] font-semibold whitespace-nowrap pill [--pill-a:var(--band-a)] [--pill-b:var(--band-a)] [--pill-tint:28%]">
                  {project.fun}
                </span>
              )}
              {building && (
                <span className="rounded-full px-2 py-px text-[0.65rem] font-semibold whitespace-nowrap pill">
                  {t.underConstructionLabel}
                </span>
              )}
            </div>
          </div>
          <p className={`text-pretty ${bodyText}`}>{project.description}</p>
          {/* The card's foot: the technologies, a dot in the same colours between each. Every
              card and every foot is as tall as the tallest on the page (useTimeline). */}
          {project.tags.length > 0 && (
            <ul
              ref={skills}
              data-band
              className="-mx-4 mt-auto -mb-4 flex flex-wrap place-content-center px-4 py-2 card-band sm:-mx-5 sm:-mb-5 sm:px-5"
              aria-label={t.technologies}
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  data-pill
                  className="inline-flex items-center gap-1 pill-ink text-[0.7rem] leading-normal not-last:after:mx-2 not-last:after:font-extrabold not-last:after:content-['·'] data-line-end:after:invisible"
                >
                  {tagIcons[tag] && <TagIconView icon={tagIcons[tag]} />}
                  {tag}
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
