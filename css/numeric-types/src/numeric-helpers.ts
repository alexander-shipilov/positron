import type { UnitValue } from "./unit-value";

/**
 * The {@link NumericHelpers} interface provides factory methods for
 * creating {@link UnitValue} instances for every supported CSS unit, plain
 * number, and percentage.
 *
 * @public
 */
export interface NumericHelpers {
  cap(value: number): UnitValue;

  ch(value: number): UnitValue;

  cm(value: number): UnitValue;

  cqb(value: number): UnitValue;

  cqh(value: number): UnitValue;

  cqi(value: number): UnitValue;

  cqmax(value: number): UnitValue;

  cqmin(value: number): UnitValue;

  cqw(value: number): UnitValue;

  deg(value: number): UnitValue;

  dpcm(value: number): UnitValue;

  dpi(value: number): UnitValue;

  dppx(value: number): UnitValue;

  dvb(value: number): UnitValue;

  dvh(value: number): UnitValue;

  dvi(value: number): UnitValue;

  dvmax(value: number): UnitValue;

  dvmin(value: number): UnitValue;

  dvw(value: number): UnitValue;

  em(value: number): UnitValue;

  ex(value: number): UnitValue;

  fr(value: number): UnitValue;

  grad(value: number): UnitValue;

  Hz(value: number): UnitValue;

  ic(value: number): UnitValue;

  in(value: number): UnitValue;

  kHz(value: number): UnitValue;

  lh(value: number): UnitValue;

  lvb(value: number): UnitValue;

  lvh(value: number): UnitValue;

  lvi(value: number): UnitValue;

  lvmax(value: number): UnitValue;

  lvmin(value: number): UnitValue;

  lvw(value: number): UnitValue;

  mm(value: number): UnitValue;

  ms(value: number): UnitValue;

  number(value: number): UnitValue;

  pc(value: number): UnitValue;

  percent(value: number): UnitValue;

  pt(value: number): UnitValue;

  px(value: number): UnitValue;

  Q(value: number): UnitValue;

  rad(value: number): UnitValue;

  rcap(value: number): UnitValue;

  rch(value: number): UnitValue;

  rem(value: number): UnitValue;

  rex(value: number): UnitValue;

  ric(value: number): UnitValue;

  rlh(value: number): UnitValue;

  s(value: number): UnitValue;

  svb(value: number): UnitValue;

  svh(value: number): UnitValue;

  svi(value: number): UnitValue;

  svmax(value: number): UnitValue;

  svmin(value: number): UnitValue;

  svw(value: number): UnitValue;

  turn(value: number): UnitValue;

  vb(value: number): UnitValue;

  vh(value: number): UnitValue;

  vi(value: number): UnitValue;

  vmax(value: number): UnitValue;

  vmin(value: number): UnitValue;

  vw(value: number): UnitValue;
}
