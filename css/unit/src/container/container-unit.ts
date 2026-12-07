import type { CqbUnit } from "./cqb-unit";
import type { CqhUnit } from "./cqh-unit";
import type { CqiUnit } from "./cqi-unit";
import type { CqmaxUnit } from "./cqmax-unit";
import type { CqminUnit } from "./cqmin-unit";
import type { CqwUnit } from "./cqw-unit";

/**
 * The {@link ContainerUnit} type represents the container query
 * percentage units (`cq*`), which specify a length relative to the dimensions
 * of a query container.
 *
 * @public
 */
export type ContainerUnit =
  CqbUnit | CqhUnit | CqiUnit | CqmaxUnit | CqminUnit | CqwUnit;
