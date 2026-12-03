import type { ReactNode } from 'react'
import type { Project } from '../data/projects.ts'
import { useStrings } from '../i18n/language.tsx'
import { cardButton } from './button.ts'
import { CardBlooms } from './garden/CardBlooms.tsx'
import { GitHubIcon, GitLabIcon, GlobeIcon } from './icons.tsx'

/** The buttons sit above the card's cover link, so each opens on its own and lights up alone. */
const aboveCover = 'relative z-1'

/**
 * A project: screenshot, year, title, description, tags and links. Tapping or clicking anywhere
 * on the card opens the live site (or the code, when there is no live site), in a new tab.
 *
 * The screenshot on top, below it the year and the links on one row, then the title, the whole
 * description and the tags. Cards side by side in a row are the same height.
 *
 * A card under construction is a little greyer and doesn't open: its buttons stay, but as plain
 * icons with a "coming soon" title, and the card has no cover link.
 */
export function ProjectCard({ project }: { project: Project }) {
  const main = project.live ? 'live' : 'repo'
  const t = useStrings().card
  const closed = project.underConstruction === true
  /** A link button, or while the card is closed, the same button greyed out and not clickable. */
  const link = (href: string, className: string, title: string, label: string, icon: ReactNode) =>
    closed ? (
      <span
        className={`${className} ${aboveCover} cursor-not-allowed opacity-50`}
        title={t.underConstruction}
        aria-disabled="true"
      >
        {icon}
        <span className="sr-only">
          {label} – {t.underConstruction}
        </span>
      </span>
    ) : (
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
      <article
        className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-card ${
          closed
            ? 'opacity-70 grayscale-[60%]'
            : 'cursor-pointer transition-[scale,border-color,box-shadow] duration-200 hover:border-accent/60 hover:shadow-lg hover:shadow-ink/10 active:scale-[0.98] motion-reduce:transition-none'
        }`}
      >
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
        <div className="flex flex-col gap-2.5 p-4 sm:p-5">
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
          {/* A closed card says why beside its title, so it is clear why it doesn't open. */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h4 className="text-lg leading-tight font-bold tracking-tight">{project.title}</h4>
            {closed && (
              <span className="rounded-full px-2 py-px text-[0.65rem] font-semibold whitespace-nowrap pill">
                {t.underConstructionLabel}
              </span>
            )}
          </div>
          <p className="text-justify text-[0.95rem] hyphens-auto text-muted lg:text-sm lg:leading-relaxed">
            {project.description}
          </p>
          {/* The tags belong to the text: what the project is made of. */}
          {project.tags.length > 0 && (
            <ul className="flex flex-wrap gap-1 pt-0.5" aria-label={t.technologies}>
              {project.tags.map((tag) => (
                <li key={tag} data-pill className="rounded-full px-1.5 py-px text-[0.6rem] pill">
                  {tag}
                </li>
              ))}
              {project.fun && (
                <li
                  data-pill
                  className="rounded-full px-1.5 py-px text-[0.6rem] font-semibold pill"
                >
                  {project.fun}
                </li>
              )}
            </ul>
          )}
        </div>
        {/* Clicking anywhere else on the card opens the main link too. This cover is a link of
            its own, hidden from screen readers and the keyboard (the buttons are there), so
            hovering the card doesn't light up the button. */}
        {!closed && (
          // biome-ignore lint/a11y/useAnchorContent: a mouse-only duplicate of the button link
          <a
            className="absolute inset-0 rounded-2xl"
            href={project.live ?? project.repo}
            target="_blank"
            rel="noreferrer"
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
      </article>
      <CardBlooms />
    </div>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
