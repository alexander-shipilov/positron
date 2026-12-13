/**
 * The {@link IdentTokenKind} type represents the `<ident-token>` bit-shifted
 * discriminant (`10 << 21`).
 *
 * @public
 */
export type IdentTokenKind = 0x01400000;

/**
 * The {@link IDENT_TOKEN_KIND} constant represents the `<ident-token>`
 * bit-shifted discriminant (`10 << 21`).
 *
 * @public
 */
export const IDENT_TOKEN_KIND: IdentTokenKind = 0x01400000;
