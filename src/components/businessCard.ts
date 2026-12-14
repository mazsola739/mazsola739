/**
 * The business card both pages open with, in the colours of the header's buttons, shaped like a real
 * one. On phones it stands upright (5 × 9), everything centred, with the photo on top; from md up it
 * lies down (9 × 5), the text on the left and the photo on the right. Shared, so switching pages does
 * not jump.
 */
export const businessCard = {
  card: 'wrapper mt-4 grid aspect-5/9 max-w-100 content-between place-items-center gap-x-10 rounded-[1.25rem] border border-line bg-button px-5 py-10 text-center shadow-lg shadow-ink/10 md:mt-7 md:aspect-9/5 md:max-w-225 md:grid-cols-[1fr_auto] md:content-center md:justify-items-stretch md:px-14 md:py-8 md:text-left',
  /** The round frame of the rainbow mane; from md in the middle of the card's height. */
  photoFrame:
    'order-first mb-6 rounded-full bg-mane p-1 shadow-xl shadow-ink/15 md:order-none md:mb-0',
  photo: 'block aspect-square w-52 rounded-full object-cover md:w-[clamp(10rem,19vw,14rem)]',
}

// SPDX-FileCopyrightText: 2026 R. Rika
// SPDX-License-Identifier: MIT
// Reusing this code is fine with my name kept on it, but please don't present it as your own original work.
