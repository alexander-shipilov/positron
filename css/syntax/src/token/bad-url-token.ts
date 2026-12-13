/**
 * The {@link BadUrlToken} type represents the `<bad-url-token>`
 * bit-shifted discriminant (`3 << 21`).
 *
 * @public
 */
export type BadUrlToken = 0x00600000;

/**
 * The {@link BAD_URL_TOKEN} constant represents the `<bad-url-token>`
 * bit-shifted discriminant (`3 << 21`).
 *
 * @public
 */
export const BAD_URL_TOKEN: BadUrlToken = 0x00600000;
