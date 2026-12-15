/**
 * The business card both pages open with, in the colours of the header's buttons, shaped like a real
 * one. On phones it stands upright (5 × 9), everything centred, with the photo on top; from md up it
 * lies down (9 × 5), the text on the left and the photo on the right. Shared, so switching pages does
 * not jump.
 *
 * Both are laid out like a real card: the name block at the top, one line at the foot (the
 * cross-reference, the Run button), so neither card looks half empty.
 */
export const businessCard = {
  card: 'wrapper mt-4 grid aspect-5/9 min-h-160 max-w-92 grid-rows-[auto_1fr] place-items-center gap-x-8 rounded-[1.25rem] border border-line bg-button px-5 py-10 text-center shadow-lg shadow-ink/10 md:mt-7 md:aspect-9/5 md:min-h-100 md:max-w-190 md:grid-cols-[1fr_auto] md:grid-rows-none md:items-start md:justify-items-stretch md:px-10 md:py-9 md:text-left',
  /** The text column, as tall as the card; its last element goes to the foot (`foot`). */
  body: 'flex flex-col self-stretch',
  foot: 'mt-auto',
  /** The photo with its label under it: on the sponsor page only (the portfolio's header already says it). */
  photoColumn:
    'order-first mb-6 flex flex-col items-center gap-3 md:order-none md:mb-0 md:self-center',
  /** The outlined label pill under the photo. */
  pill: 'flex w-fit max-w-full items-center justify-center gap-2 rounded-full border border-accent/40 bg-label py-1 pr-3 pl-1.5 text-[0.6rem] font-bold whitespace-nowrap text-accent uppercase min-[400px]:text-[0.7rem] md:text-xs md:tracking-wider',
  /** The round frame of the rainbow mane. */
  photoFrame: 'rounded-full bg-mane p-1 shadow-xl shadow-ink/15',
  photo: 'block aspect-square w-52 rounded-full object-cover md:w-[clamp(8rem,16vw,11.5rem)]',
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
