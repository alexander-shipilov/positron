/**
 * The {@link IntegerNumberTokenKind} type represents the `"integer"`-flagged
 * `<number-token>` bit-shifted discriminant (`26 << 21`, bit 21 cleared).
 *
 * @public
 */
export type IntegerNumberTokenKind = 0x03400000;

/**
 * The {@link INTEGER_NUMBER_TOKEN_KIND} constant represents the
 * `"integer"`-flagged `<number-token>` bit-shifted discriminant (`26 << 21`,
 * bit 21 cleared).
 *
 * @public
 */
export const INTEGER_NUMBER_TOKEN_KIND: IntegerNumberTokenKind = 0x03400000;
