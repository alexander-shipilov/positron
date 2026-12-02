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
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cap}
   */
  public cap(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cap);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.ch}
   */
  public ch(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ch);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cm}
   */
  public cm(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cm);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cqb}
   */
  public cqb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cqh}
   */
  public cqh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cqi}
   */
  public cqi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cqmax}
   */
  public cqmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cqmin}
   */
  public cqmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.cqw}
   */
  public cqw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Cqw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.deg}
   */
  public deg(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Deg);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dpcm}
   */
  public dpcm(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dpcm);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dpi}
   */
  public dpi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dpi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dppx}
   */
  public dppx(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dppx);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dvb}
   */
  public dvb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dvh}
   */
  public dvh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dvi}
   */
  public dvi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dvmax}
   */
  public dvmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dvmin}
   */
  public dvmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.dvw}
   */
  public dvw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Dvw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.em}
   */
  public em(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Em);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.ex}
   */
  public ex(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ex);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.fr}
   */
  public fr(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Fr);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.grad}
   */
  public grad(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Grad);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.Hz}
   */
  public Hz(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Hz);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.ic}
   */
  public ic(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ic);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.in}
   */
  public in(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.In);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.kHz}
   */
  public kHz(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Khz);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.lh}
   */
  public lh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.lvb}
   */
  public lvb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.lvh}
   */
  public lvh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.lvi}
   */
  public lvi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.lvmax}
   */
  public lvmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.lvmin}
   */
  public lvmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.lvw}
   */
  public lvw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Lvw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.mm}
   */
  public mm(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Mm);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.ms}
   */
  public ms(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ms);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.number}
   */
  public number(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Number);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.pc}
   */
  public pc(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Pc);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.percent}
   */
  public percent(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Percent);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.pt}
   */
  public pt(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Pt);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.px}
   */
  public px(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Px);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.Q}
   */
  public Q(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Q);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.rad}
   */
  public rad(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rad);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.rcap}
   */
  public rcap(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rcap);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.rch}
   */
  public rch(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rch);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.rem}
   */
  public rem(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rem);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.rex}
   */
  public rex(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rex);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.ric}
   */
  public ric(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Ric);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.rlh}
   */
  public rlh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Rlh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.s}
   */
  public s(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.S);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.svb}
   */
  public svb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.svh}
   */
  public svh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.svi}
   */
  public svi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.svmax}
   */
  public svmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.svmin}
   */
  public svmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.svw}
   */
  public svw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Svw);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.turn}
   */
  public turn(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Turn);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.vb}
   */
  public vb(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vb);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.vh}
   */
  public vh(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vh);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.vi}
   */
  public vi(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vi);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.vmax}
   */
  public vmax(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vmax);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.vmin}
   */
  public vmin(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vmin);
  }

  /**
   * {@inheritDoc @positron/css-numeric-types#NumericHelpers.vw}
   */
  public vw(value: number): NumUnitValue {
    return new this.CSSUnitValue(value, UNIT.Vw);
  }
}
