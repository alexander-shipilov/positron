import type { CodePoint } from "../../code-point/code-point";

/**
 * The {@link DeviceControlOne} type represents `U+0011` DEVICE
 * CONTROL ONE (`DC1`).
 *
 * @public
 */
export type DeviceControlOne = CodePoint<0x0011>;

/**
 * The {@link DEVICE_CONTROL_ONE} constant represents `U+0011`
 * DEVICE CONTROL ONE (`DC1`).
 *
 * @public
 */
export const DEVICE_CONTROL_ONE: DeviceControlOne = 0x0011 as DeviceControlOne;
