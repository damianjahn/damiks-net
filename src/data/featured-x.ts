export type FeaturedXPost = {
  /** Full post URL, e.g. https://x.com/itsdamiks/status/1234567890 */
  url: string;
  /** Short excerpt shown on the card. */
  excerpt: string;
  /** Optional display date, e.g. 2026-12-01 */
  date?: string;
};

/**
 * Pin 2–3 featured @ItsDamiks posts here.
 * X's free API cannot read posts, so these cards are curated by hand.
 *
 * Leave this array empty to show a clean follow CTA instead of empty boxes.
 *
 * Example:
 * export const featuredXPosts: FeaturedXPost[] = [
 *   {
 *     url: 'https://x.com/itsdamiks/status/POST_ID',
 *     excerpt: 'Short excerpt of the post.',
 *     date: '2026-12-01',
 *   },
 * ];
 */
export const featuredXPosts: FeaturedXPost[] = [];
