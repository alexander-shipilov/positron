import type {
  NumNumericHelpers,
  NumUnitValue,
  NumUnitValueClass,
} from "./@x/css-numeric-types";
import type { HelpersImpl } from "./helpers/helpers-impl";
import { UNIT } from "./shared/unit";

/**
 * The {@link NumericHelpers} class implements unit factory helper methods
 * matching the global `CSS` namespace API.
 *
 * @public
 */
export class NumericHelpers implements NumNumericHelpers {
  /**
   * The {@link NumericHelpers.CSSUnitValue} read-only property stores the
   * bound `CssUnitValue` constructor.
   */
  protected readonly CSSUnitValue: NumUnitValueClass;

  /**
   * The {@link NumericHelpers} constructor creates a new
   * {@link NumericHelpers} instance.
   *
   * @param impl - The numeric registry providing `CSSUnitValue`.
   */
  public constructor(impl: HelpersImpl) {
    this.CSSUnitValue = impl.CSSUnitValue;
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cap}
   */
  public cap(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cap);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.ch}
   */
  public ch(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ch);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cm}
   */
  public cm(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cm);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cqb}
   */
  public cqb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cqh}
   */
  public cqh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cqi}
   */
  public cqi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cqmax}
   */
  public cqmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cqmin}
   */
  public cqmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.cqw}
   */
  public cqw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.deg}
   */
  public deg(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Deg);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dpcm}
   */
  public dpcm(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dpcm);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dpi}
   */
  public dpi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dpi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dppx}
   */
  public dppx(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dppx);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dvb}
   */
  public dvb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dvh}
   */
  public dvh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dvi}
   */
  public dvi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dvmax}
   */
  public dvmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dvmin}
   */
  public dvmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.dvw}
   */
  public dvw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.em}
   */
  public em(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Em);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.ex}
   */
  public ex(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ex);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.fr}
   */
  public fr(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Fr);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.grad}
   */
  public grad(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Grad);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.Hz}
   */
  public Hz(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Hz);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.ic}
   */
  public ic(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ic);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.in}
   */
  public in(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.In);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.kHz}
   */
  public kHz(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Khz);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.lh}
   */
  public lh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.lvb}
   */
  public lvb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.lvh}
   */
  public lvh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.lvi}
   */
  public lvi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.lvmax}
   */
  public lvmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.lvmin}
   */
  public lvmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.lvw}
   */
  public lvw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.mm}
   */
  public mm(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Mm);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.ms}
   */
  public ms(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ms);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.number}
   */
  public number(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Number);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.pc}
   */
  public pc(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Pc);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.percent}
   */
  public percent(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Percent);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.pt}
   */
  public pt(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Pt);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.px}
   */
  public px(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Px);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.Q}
   */
  public Q(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Q);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.rad}
   */
  public rad(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rad);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.rcap}
   */
  public rcap(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rcap);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.rch}
   */
  public rch(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rch);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.rem}
   */
  public rem(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rem);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.rex}
   */
  public rex(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rex);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.ric}
   */
  public ric(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ric);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.rlh}
   */
  public rlh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rlh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.s}
   */
  public s(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.S);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.svb}
   */
  public svb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.svh}
   */
  public svh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.svi}
   */
  public svi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.svmax}
   */
  public svmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.svmin}
   */
  public svmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.svw}
   */
  public svw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.turn}
   */
  public turn(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Turn);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.vb}
   */
  public vb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.vh}
   */
  public vh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.vi}
   */
  public vi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.vmax}
   */
  public vmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.vmin}
   */
  public vmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#CssNumericHelpers.vw}
   */
  public vw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vw);
  }
}
