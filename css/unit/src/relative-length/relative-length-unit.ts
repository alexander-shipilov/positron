import type { ContainerUnit } from "../container/container-unit";
import type { FontUnit } from "../font/font-unit";
import type { ViewportUnit } from "../viewport/viewport-unit";

/**
 * The {@link RelativeLengthUnit} type represents the relative `<length>`
 * units, which specify a length relative to another length.
 *
 * @public
 */
export type RelativeLengthUnit = ContainerUnit | FontUnit | ViewportUnit;
