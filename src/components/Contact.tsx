import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { profile } from '../data/profile.ts'
import { useStrings } from '../i18n/language.tsx'
import { cardButton, headerButton, headerLabel } from './button.ts'
import { ContactForm } from './ContactForm.tsx'
import { CloseIcon, MailIcon } from './icons.tsx'

/**
 * The header's Contact me button and the window it opens, with the message form. The window is a
 * modal <dialog>: the page behind it is dimmed and out of reach, Esc or the x closes it, and so
 * does a click on the dimmed page around it. It is rendered at the end of <body>, not inside the
 * header, whose blurred background would otherwise trap it. The window never scrolls: on a short
 * screen the message box gives up some of its height instead. Its sizes, colours and buttons are
 * the project cards' own, so it looks like one more card of the page. No access key, no button.
 */
/** `link` is the footer's: a small text link with an envelope, beside Sponsor me. */
export function ContactButton({ look = 'button' }: { look?: 'button' | 'link' }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const t = useStrings().contact
  if (!profile.contactFormKey) return null

  return (
    <>
      <button
        type="button"
        className={
          look === 'link'
            ? 'cursor-pointer font-semibold text-accent hover:underline'
            : headerButton
        }
        onClick={() => {
          dialog.current?.showModal()
          // Start in the Name field rather than on the x.
          dialog.current?.querySelector('input')?.focus()
        }}
        aria-haspopup="dialog"
        title={t.button}
      >
        {/* In the footer's line of text the envelope sits on the text's baseline, like the ♥. */}
        <MailIcon className={look === 'link' ? 'inline align-[-0.12em]' : undefined} />
        {look === 'link' ? ' ' : null}
        <span className={look === 'link' ? undefined : headerLabel}>{t.button}</span>
      </button>
      {createPortal(
        // biome-ignore lint/a11y/useKeyWithClickEvents: the click is only for the dimmed page around the window; Esc already closes it from the keyboard.
        <dialog
          ref={dialog}
          className="m-auto max-h-[calc(100dvh-2rem)] w-[min(100%-2rem,26rem)] flex-col overflow-y-auto rounded-2xl border border-line bg-card text-ink opacity-100 shadow-2xl transition-[opacity,scale] duration-200 backdrop:bg-black/45 backdrop:backdrop-blur-sm open:flex motion-reduce:transition-none starting:open:scale-95 starting:open:opacity-0"
          aria-labelledby="contact-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close()
          }}
        >
          <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h2 id="contact-title" className="text-lg leading-tight font-bold tracking-tight">
                  {t.title}
                </h2>
                <p className="mt-1 text-sm text-muted">{t.intro}</p>
              </div>
              <button
                type="button"
                className={`${cardButton.secondary} shrink-0 cursor-pointer`}
                onClick={() => dialog.current?.close()}
                aria-label={t.close}
                title={t.close}
              >
                <CloseIcon />
              </button>
            </div>
            <ContactForm />
          </div>
        </dialog>,
        document.body,
      )}
    </>
  )
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
