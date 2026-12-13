/**
 * The {@link CdcToken} type represents the `<CDC-token>` bit-shifted
 * discriminant (`4 << 21`).
 *
 * @public
 */
export type CdcToken = 0x00800000;

/**
 * The {@link CDC_TOKEN} constant represents the `<CDC-token>` bit-shifted
 * discriminant (`4 << 21`).
 *
 * @public
 */
export const CDC_TOKEN: CdcToken = 0x00800000;
