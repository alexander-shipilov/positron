import type { DvbUnit } from "./dvb-unit";
import type { DvhUnit } from "./dvh-unit";
import type { DviUnit } from "./dvi-unit";
import type { DvmaxUnit } from "./dvmax-unit";
import type { DvminUnit } from "./dvmin-unit";
import type { DvwUnit } from "./dvw-unit";
import type { LvbUnit } from "./lvb-unit";
import type { LvhUnit } from "./lvh-unit";
import type { LviUnit } from "./lvi-unit";
import type { LvmaxUnit } from "./lvmax-unit";
import type { LvminUnit } from "./lvmin-unit";
import type { LvwUnit } from "./lvw-unit";
import type { SvbUnit } from "./svb-unit";
import type { SvhUnit } from "./svh-unit";
import type { SviUnit } from "./svi-unit";
import type { SvmaxUnit } from "./svmax-unit";
import type { SvminUnit } from "./svmin-unit";
import type { SvwUnit } from "./svw-unit";
import type { VbUnit } from "./vb-unit";
import type { VhUnit } from "./vh-unit";
import type { ViUnit } from "./vi-unit";
import type { VmaxUnit } from "./vmax-unit";
import type { VminUnit } from "./vmin-unit";
import type { VwUnit } from "./vw-unit";

/**
 * The {@link ViewportUnit} type represents the
 * viewport-percentage units, which are relative to the size of the initial
 * containing block.
 *
 * @remarks
 * There are four variants of the viewport-percentage length units,
 * corresponding to three (possibly identical) notions of the viewport size.
 *
 * ##### Default viewport-percentage units
 *
 * The default viewport-percentage units (`v*`) are defined with respect to
 * the large viewport size: the viewport sized assuming any UA interfaces
 * that are dynamically expanded and retracted to be retracted.
 *
 * The sizes of the default viewport-percentage units are fixed (and
 * therefore stable) unless the viewport itself is resized.
 *
 * ##### Large viewport-percentage units
 *
 * The large viewport-percentage units (`lv*`) are defined with respect to
 * the large viewport size: the viewport sized assuming any UA interfaces
 * that are dynamically expanded and retracted to be retracted.
 *
 * The sizes of the large viewport-percentage units are fixed (and therefore
 * stable) unless the viewport itself is resized.
 *
 * ##### Small viewport-percentage units
 *
 * The small viewport-percentage units (`sv*`) are defined with respect to
 * the small viewport size: the viewport sized assuming any UA interfaces
 * that are dynamically expanded and retracted to be expanded.
 *
 * The sizes of the small viewport-percentage units are fixed (and therefore
 * stable) unless the viewport itself is resized.
 *
 * ##### Dynamic viewport-percentage units
 *
 * The dynamic viewport-percentage units (`dv*`) are defined with respect to
 * the dynamic viewport size: the viewport sized with dynamic consideration
 * of any UA interfaces that are dynamically expanded and retracted.
 *
 * The sizes of the dynamic viewport-percentage units are not stable even
 * while the viewport itself is unchanged. Using these units can cause
 * content to resize e.g. while the user scrolls the page. Depending on
 * usage, this can be disturbing to the user and/or costly in terms of
 * performance.
 *
 * @public
 */
export type ViewportUnit =
  | DvbUnit
  | DvhUnit
  | DviUnit
  | DvmaxUnit
  | DvminUnit
  | DvwUnit
  | LvbUnit
  | LvhUnit
  | LviUnit
  | LvmaxUnit
  | LvminUnit
  | LvwUnit
  | SvbUnit
  | SvhUnit
  | SviUnit
  | SvmaxUnit
  | SvminUnit
  | SvwUnit
  | VbUnit
  | VhUnit
  | ViUnit
  | VmaxUnit
  | VminUnit
  | VwUnit;
