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
  card: 'wrapper mt-4 grid aspect-5/9 min-h-180 max-w-100 grid-rows-[auto_1fr] place-items-center gap-x-10 rounded-[1.25rem] border border-line bg-button px-5 py-10 text-center shadow-lg shadow-ink/10 md:mt-7 md:aspect-9/5 md:min-h-125 md:max-w-225 md:grid-cols-[1fr_auto] md:grid-rows-none md:items-start md:justify-items-stretch md:px-14 md:py-12 md:text-left',
  /** The text column, as tall as the card; its last element goes to the foot (`foot`). */
  body: 'flex flex-col self-stretch',
  foot: 'mt-auto',
  /** The outlined pill on top, one width on both cards. */
  pill: 'mx-auto flex w-80 max-w-full items-center justify-center gap-2 rounded-full border border-accent/40 bg-label py-1 pr-3 pl-1.5 text-[0.6rem] font-bold whitespace-nowrap text-accent uppercase min-[360px]:text-[0.7rem] min-[400px]:text-xs min-[430px]:tracking-wider md:mx-0 md:w-100 md:text-sm md:tracking-widest',
  /** The round frame of the rainbow mane; from md in the middle of the card's height. */
  photoFrame:
    'order-first mb-6 rounded-full bg-mane p-1 shadow-xl shadow-ink/15 md:order-none md:mb-0 md:self-center',
  photo: 'block aspect-square w-52 rounded-full object-cover md:w-[clamp(10rem,19vw,14rem)]',
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
