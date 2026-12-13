/**
 * The {@link IntegerDimensionTokenKind} type represents the
 * `"integer"`-flagged `<dimension-token>` bit-shifted discriminant
 * (`28 << 21`, bit 21 cleared).
 *
 * @public
 */
export type IntegerDimensionTokenKind = 0x03800000;

/**
 * The {@link INTEGER_DIMENSION_TOKEN_KIND} constant represents the
 * `"integer"`-flagged `<dimension-token>` bit-shifted discriminant
 * (`28 << 21`, bit 21 cleared).
 *
 * @public
 */
export const INTEGER_DIMENSION_TOKEN_KIND: IntegerDimensionTokenKind = 0x03800000;
