/**
 * Where the shine on a LEGO stud goes, as shares of the stud, matching the ground's
 * drawing (lego-ground.svg): its studs are 48 wide and 17 tall, with a 10 by 12 highlight
 * 4 in from the left and 3 down from the top.
 */
export const STUD_HIGHLIGHT = {
	left: 4 / 48,
	top: 3 / 17,
	width: 10 / 48,
	height: 12 / 17
};

/**
 * How far a stud reaches down into the piece it stands on, in the drawing's units. The
 * piece is drawn over it, so there's no gap between them.
 */
export const STUD_OVERLAP = 1;
