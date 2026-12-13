/**
 * The {@link BadStringTokenKind} type represents the `<bad-string-token>`
 * bit-shifted discriminant (`2 << 21`).
 *
 * @public
 */
export type BadStringTokenKind = 0x00400000;

/**
 * The {@link BAD_STRING_TOKEN_KIND} constant represents the
 * `<bad-string-token>` bit-shifted discriminant (`2 << 21`).
 *
 * @public
 */
export const BAD_STRING_TOKEN_KIND: BadStringTokenKind = 0x00400000;
