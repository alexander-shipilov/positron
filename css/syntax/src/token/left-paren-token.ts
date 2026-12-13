/**
 * The {@link LeftParenToken} type represents the `<(-token>` bit-shifted
 * discriminant (`12 << 21`).
 *
 * @public
 */
export type LeftParenToken = 0x01800000;

/**
 * The {@link LEFT_PAREN_TOKEN} constant represents the `<(-token>` bit-shifted
 * discriminant (`12 << 21`).
 *
 * @public
 */
export const LEFT_PAREN_TOKEN: LeftParenToken = 0x01800000;
