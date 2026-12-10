import { arrangeFriends } from '#lib/lego-friend.utils.ts';
import type { PageServerLoad } from './$types';

/**
 * Shuffles the friends on the server, so the page and the browser agree on the order.
 * Shuffling in the component instead would pick a different order on the server and in
 * the browser, and the characters would jump around as the page loads.
 */
export const load: PageServerLoad = () => ({ friends: arrangeFriends() });
