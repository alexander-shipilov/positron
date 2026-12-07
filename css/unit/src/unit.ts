import type { AngleUnit } from "./angle/angle-unit";
import type { FlexUnit } from "./flex/flex-unit";
import type { FrequencyUnit } from "./frequency/frequency-unit";
import type { LengthUnit } from "./length/length-unit";
import type { ResolutionUnit } from "./resolution/resolution-unit";
import type { TimeUnit } from "./time/time-unit";
import type { UnitEnum } from "./unit-enum";

/**
 * The {@link Unit} type represents the identifiers of the supported CSS
 * units.
 *
 * @public
 */
export type Unit =
  AngleUnit | FlexUnit | FrequencyUnit | LengthUnit | ResolutionUnit | TimeUnit;

/**
 * The {@link UNIT} constant represents an enumeration of identifiers for
 * supported CSS units of measurement.
 *
 * @public
 */
export const UNIT: UnitEnum<Unit> = Object.freeze({
  Cap: "cap",
  Ch: "ch",
  Cm: "cm",
  Cqb: "cqb",
  Cqh: "cqh",
  Cqi: "cqi",
  Cqmax: "cqmax",
  Cqmin: "cqmin",
  Cqw: "cqw",
  Deg: "deg",
  Dpcm: "dpcm",
  Dpi: "dpi",
  Dppx: "dppx",
  Dvb: "dvb",
  Dvh: "dvh",
  Dvi: "dvi",
  Dvmax: "dvmax",
  Dvmin: "dvmin",
  Dvw: "dvw",
  Em: "em",
  Ex: "ex",
  Fr: "fr",
  Grad: "grad",
  Hz: "hz",
  Ic: "ic",
  In: "in",
  Khz: "khz",
  Lh: "lh",
  Lvb: "lvb",
  Lvh: "lvh",
  Lvi: "lvi",
  Lvmax: "lvmax",
  Lvmin: "lvmin",
  Lvw: "lvw",
  Mm: "mm",
  Ms: "ms",
  Pc: "pc",
  Pt: "pt",
  Px: "px",
  Q: "q",
  Rad: "rad",
  Rcap: "rcap",
  Rch: "rch",
  Rem: "rem",
  Rex: "rex",
  Ric: "ric",
  Rlh: "rlh",
  S: "s",
  Svb: "svb",
  Svh: "svh",
  Svi: "svi",
  Svmax: "svmax",
  Svmin: "svmin",
  Svw: "svw",
  Turn: "turn",
  Vb: "vb",
  Vh: "vh",
  Vi: "vi",
  Vmax: "vmax",
  Vmin: "vmin",
  Vw: "vw",
  X: "x",
} as const);
