/**
 * Classes for the buttons in the top left corner (Instructions, Powered By and Source
 * Code), so they all look alike: round with just an icon on phones, and from tablet width
 * up, pills with the icon and a label (BUTTON_LABEL_CLASS), lined up on the left so the
 * icons line up when the pills are stretched to the same width.
 */
export const ROUND_BUTTON_CLASS =
	'flex h-10 min-w-10 items-center justify-center gap-2 rounded-full md:justify-start md:px-4 border border-stone-300 bg-white/90 text-stone-700 shadow-sm transition-colors hover:border-stone-400 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800';

/**
 * Classes for a top left button's label: hidden on phones, where three labeled buttons
 * don't fit beside the portfolio link, and shown from tablet width up.
 */
export const BUTTON_LABEL_CLASS = 'hidden text-sm font-medium md:inline';
