/**
 * The {@link IdentToken} type represents the `<ident-token>` bit-shifted
 * discriminant (`10 << 21`).
 *
 * @public
 */
export type IdentToken = 0x01400000;

/**
 * The {@link IDENT_TOKEN} constant represents the `<ident-token>` bit-shifted
 * discriminant (`10 << 21`).
 *
 * @public
 */
export const IDENT_TOKEN: IdentToken = 0x01400000;
