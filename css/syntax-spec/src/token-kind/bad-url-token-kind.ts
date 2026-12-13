/**
 * The {@link BadUrlTokenKind} type represents the `<bad-url-token>`
 * bit-shifted discriminant (`3 << 21`).
 *
 * @public
 */
export type BadUrlTokenKind = 0x00600000;

/**
 * The {@link BAD_URL_TOKEN_KIND} constant represents the `<bad-url-token>`
 * bit-shifted discriminant (`3 << 21`).
 *
 * @public
 */
export const BAD_URL_TOKEN_KIND: BadUrlTokenKind = 0x00600000;
