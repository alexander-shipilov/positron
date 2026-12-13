/**
 * The {@link NumberToken} type represents the `<number-token>` bit-shifted
 * discriminant (`26 << 21`, bit 21 cleared).
 *
 * @public
 */
export type NumberToken = 0x03400000;

/**
 * The {@link NUMBER_TOKEN} constant represents the `<number-token>`
 * bit-shifted discriminant (`26 << 21`, bit 21 cleared).
 *
 * @public
 */
export const NUMBER_TOKEN: NumberToken = 0x03400000;
