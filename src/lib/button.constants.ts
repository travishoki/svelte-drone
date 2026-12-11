/**
 * The look every white pill button shares: the buttons in the top left corner, the
 * portfolio link in the top right, and Play again at the end. Add the size, spacing and
 * font weight for each.
 */
export const PILL_BUTTON_CLASS =
	'rounded-full border border-stone-300 bg-white/90 text-stone-700 shadow-sm transition-colors hover:border-stone-400 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800';

/**
 * How tall the buttons in the screen's corners are (the Instructions, Powered By and Source
 * Code buttons, and the portfolio link): 48px, with 14px text. They're pinned to the
 * screen at a fixed size, so they stay readable and in the corners on any screen.
 */
export const UI_BUTTON_SIZE_CLASS = 'h-12 text-sm';

/**
 * Classes for the buttons in the top left corner of the screen (Instructions, Powered By
 * and Source Code), so they all look alike. Their other sizes are in `em` of their text:
 * round with just an icon on phones, and from tablet width up, pills with the icon and a
 * label (BUTTON_LABEL_CLASS), lined up on the left so the icons line up when the pills are
 * stretched to the same width.
 */
export const ROUND_BUTTON_CLASS = `flex ${UI_BUTTON_SIZE_CLASS} min-w-12 items-center justify-center gap-[0.57em] md:justify-start md:px-[1.14em] font-medium ${PILL_BUTTON_CLASS}`;

/** Classes for a button's icon: a little bigger than its text. */
export const BUTTON_ICON_CLASS = 'size-[1.43em] shrink-0';

/**
 * Classes for a top left button's label: hidden on phones, where the game (and so the
 * text) is too small to read, and shown from tablet width up.
 */
export const BUTTON_LABEL_CLASS = 'hidden md:inline';
