/**
 * The {@link RightParenToken} type represents the `<)-token>` bit-shifted
 * discriminant (`16 << 21`).
 *
 * @public
 */
export type RightParenToken = 0x02000000;

/**
 * The {@link RIGHT_PAREN_TOKEN} constant represents the `<)-token>`
 * bit-shifted discriminant (`16 << 21`).
 *
 * @public
 */
export const RIGHT_PAREN_TOKEN: RightParenToken = 0x02000000;
