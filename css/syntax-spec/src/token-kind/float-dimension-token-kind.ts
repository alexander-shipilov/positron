/**
 * The {@link FloatDimensionTokenKind} type represents the floating-point
 * `<dimension-token>` bit-shifted discriminant (`29 << 21`, bit 21 set).
 *
 * @public
 */
export type FloatDimensionTokenKind = 0x03a00000;

/**
 * The {@link FLOAT_DIMENSION_TOKEN_KIND} constant represents the
 * floating-point `<dimension-token>` bit-shifted discriminant (`29 << 21`,
 * bit 21 set).
 *
 * @public
 */
export const FLOAT_DIMENSION_TOKEN_KIND: FloatDimensionTokenKind = 0x03a00000;
