/**
 * The {@link DelimTokenKind} type represents the `<delim-token>` bit-shifted
 * discriminant (`8 << 21`).
 *
 * @public
 */
export type DelimTokenKind = 0x01000000;

/**
 * The {@link DELIM_TOKEN_KIND} constant represents the `<delim-token>`
 * bit-shifted discriminant (`8 << 21`).
 *
 * @public
 */
export const DELIM_TOKEN_KIND: DelimTokenKind = 0x01000000;
