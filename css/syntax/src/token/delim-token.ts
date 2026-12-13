/**
 * The {@link DelimToken} type represents the `<delim-token>` bit-shifted
 * discriminant (`8 << 21`).
 *
 * @public
 */
export type DelimToken = 0x01000000;

/**
 * The {@link DELIM_TOKEN} constant represents the `<delim-token>` bit-shifted
 * discriminant (`8 << 21`).
 *
 * @public
 */
export const DELIM_TOKEN: DelimToken = 0x01000000;
