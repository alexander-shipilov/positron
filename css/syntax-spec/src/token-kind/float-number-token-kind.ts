/**
 * The {@link FloatNumberTokenKind} type represents the floating-point
 * `<number-token>` bit-shifted discriminant (`27 << 21`, bit 21 set).
 *
 * @public
 */
export type FloatNumberTokenKind = 0x03600000;

/**
 * The {@link FLOAT_NUMBER_TOKEN_KIND} constant represents the floating-point
 * `<number-token>` bit-shifted discriminant (`27 << 21`, bit 21 set).
 *
 * @public
 */
export const FLOAT_NUMBER_TOKEN_KIND: FloatNumberTokenKind = 0x03600000;
