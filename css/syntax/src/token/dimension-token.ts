/**
 * The {@link DimensionToken} type represents the `<dimension-token>`
 * bit-shifted discriminant (`28 << 21`, bit 21 cleared).
 *
 * @public
 */
export type DimensionToken = 0x03800000;

/**
 * The {@link DIMENSION_TOKEN} constant represents the `<dimension-token>`
 * bit-shifted discriminant (`28 << 21`, bit 21 cleared).
 *
 * @public
 */
export const DIMENSION_TOKEN: DimensionToken = 0x03800000;
