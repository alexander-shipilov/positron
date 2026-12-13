/**
 * The {@link LeftParenTokenKind} type represents the `<(-token>` bit-shifted
 * discriminant (`12 << 21`).
 *
 * @public
 */
export type LeftParenTokenKind = 0x01800000;

/**
 * The {@link LEFT_PAREN_TOKEN_KIND} constant represents the `<(-token>`
 * bit-shifted discriminant (`12 << 21`).
 *
 * @public
 */
export const LEFT_PAREN_TOKEN_KIND: LeftParenTokenKind = 0x01800000;
