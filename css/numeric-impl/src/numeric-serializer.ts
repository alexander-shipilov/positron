import { assert, isFiniteNumber, never } from "@positron/utils";

import type {
  ImplSerializeMathOpts,
  ImplSerializeOpts,
} from "./@x/css-numeric-impl-types";
import type {
  NumMathClamp,
  NumMathInvert,
  NumMathMax,
  NumMathMin,
  NumMathNegate,
  NumMathProduct,
  NumMathSum,
  NumMathValue,
  NumNumericValue,
  NumUnitValue,
} from "./@x/css-numeric-types";
import type { Serializer } from "./serializer/serializer";
import type { SerializerImpl } from "./serializer/serializer-impl";
import { NumericPart } from "./part/numeric-part";
import { UNIT } from "./shared/unit";

/**
 * The {@link NumericSerializer} class implements CSSOM string serialization
 * for numeric values and math expressions.
 *
 * @public
 */
export class NumericSerializer
  extends NumericPart<SerializerImpl>
  implements Serializer
{
  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.serializeMathValue}
   */
  public serializeMathValue(
    $this: NumMathValue,
    opts: ImplSerializeMathOpts = {},
  ): string {
    const { impl } = this;

    switch (true) {
      case $this instanceof impl.CSSMathClamp:
        return this.serializeMathClamp($this);
      case $this instanceof impl.CSSMathInvert:
        return this.serializeMathInvert($this, opts);
      case $this instanceof impl.CSSMathMax:
      case $this instanceof impl.CSSMathMin:
        return this.serializeMathMaxMin($this);
      case $this instanceof impl.CSSMathNegate:
        return this.serializeMathNegate($this, opts);
      case $this instanceof impl.CSSMathProduct:
        return this.serializeMathProduct($this, opts);
      case $this instanceof impl.CSSMathSum:
        return this.serializeMathSum($this, opts);
      default:
        return never("Invalid `MathValue`");
    }
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.serializeNumericValue}
   */
  public serializeNumericValue(
    $this: NumNumericValue,
    opts: ImplSerializeOpts = {},
  ): string {
    const { impl } = this;

    switch (true) {
      case $this instanceof impl.CSSMathValue:
        return this.serializeMathValue($this, opts);
      case $this instanceof impl.CSSUnitValue:
        return this.serializeUnitValue($this);
      default:
        return never("Invalid `NumericValue`");
    }
  }

  /**
   * {@inheritDoc @positron/css-numeric-impl-types#Numeric.serializeUnitValue}
   */
  public serializeUnitValue($this: NumUnitValue): string {
    const { impl } = this;
    const { unit, value } = impl.getUnitValueInternalSlots($this);

    let s = this.serializeNumber(value);

    if (unit === UNIT.Percent) {
      s += "%";
    } else if (unit !== UNIT.Number) {
      s += unit;
    }

    return s;
  }

  /**
   * A. If `paren-less` is true, continue to the next step; otherwise,
   *    if `nested` is true, append "(" to `s`; otherwise, append "calc("
   *    to `s`.
   *
   * ...
   *
   * B. If `paren-less` is false, append ")" to s,
   */
  protected parens(s: string, opts: ImplSerializeMathOpts) {
    return opts.parenLess ? s : (opts.nested ? "(" : "calc(") + s + ")";
  }

  /**
   *
   */
  protected serializeMathClamp($this: NumMathClamp): string {
    const { lower, upper, value } = this.impl.getMathClampInternalSlots($this);

    return (
      $this.operator +
      "(" +
      [lower, value, upper]
        .map((item) =>
          this.serializeNumericValue(item, { nested: true, parenLess: true }),
        )
        .join(", ") +
      ")"
    );
  }

  /**
   * https://www.w3.org/TR/css-typed-om-1/#serialize-a-cssmathvalue
   *
   * To serialize a CSSMathValue `this`, with optional arguments `nested`, a
   * boolean (defaulting to false if unspecified), `paren-less`, a boolean
   * (defaulting to false if unspecified), perform the following steps.
   *
   * 1. Let `s` initially be the empty string.
   *
   * ...
   *
   * 6. Otherwise, if `this` is a CSSMathInvert:
   *
   *    1. If `paren-less` is true, continue to the next step; otherwise,
   *       if `nested` is true, append "(" to `s`; otherwise, append "calc("
   *       to `s`.
   *
   *    2. Append "1 / " to `s`.
   *
   *    3. Serialize `this`’s value internal slot with `nested` set to true,
   *       and append the result to `s`.
   *
   *    4. If `paren-less` is false, append ")" to `s`,
   *
   *    5. Return `s`.
   */
  protected serializeMathInvert(
    $this: NumMathInvert,
    opts: ImplSerializeMathOpts = {},
  ): string {
    return this.parens(
      "1 / " +
        this.serializeNumericValue(
          this.impl.getMathUnaryInternalSlots($this).value,
          { nested: true },
        ),
      opts,
    );
  }

  /**
   * https://www.w3.org/TR/css-typed-om-1/#serialize-a-cssmathvalue
   *
   * To serialize a CSSMathValue `this`, with optional arguments `nested`, a
   * boolean (defaulting to false if unspecified), `paren-less`, a boolean
   * (defaulting to false if unspecified), perform the following steps.
   *
   * 1. Let `s` initially be the empty string.
   *
   * 2. If `this` is a CSSMathMin or CSSMathMax:
   *
   *    1. Append "min(" or "max(" to `s`, as appropriate.
   *
   *    2. For each `arg` in this’s values internal slot, serialize `arg`
   *       with `nested` and `paren-less` both true, and append the result
   *       to `s`, appending a ", " between successive values.
   *
   *    3.Append ")" to `s` and return `s`.
   */
  protected serializeMathMaxMin($this: NumMathMax | NumMathMin): string {
    const { impl } = this;
    const { values } = impl.getMathVariadicInternalSlots($this);

    return (
      $this.operator +
      "(" +
      values
        .map((value) =>
          this.serializeNumericValue(value, { nested: true, parenLess: true }),
        )
        .join(", ") +
      ")"
    );
  }

  /**
   * https://www.w3.org/TR/css-typed-om-1/#serialize-a-cssmathvalue
   *
   * To serialize a CSSMathValue `this`, with optional arguments `nested`, a
   * boolean (defaulting to false if unspecified), `paren-less`, a boolean
   * (defaulting to false if unspecified), perform the following steps.
   *
   * 1. Let `s` initially be the empty string.
   *
   * ...
   *
   * 3. Otherwise, if `this` is a CSSMathNegate:
   *
   *    1. If `paren-less` is true, continue to the next step; otherwise,
   *       if `nested` is true, append "(" to `s`; otherwise, append "calc("
   *       to `s`.
   *
   *    2. Append "-" to `s`.
   *
   *    3. Serialize `this`’s value internal slot with `nested` set to true,
   *       and append the result to `s`.
   *
   *    4. If `paren-less` is false, append ")" to `s`,
   *
   *    5. Return `s`.
   */
  protected serializeMathNegate(
    $this: NumMathNegate,
    opts: ImplSerializeMathOpts = {},
  ): string {
    return this.parens(
      "-" +
        this.serializeNumericValue(
          this.impl.getMathUnaryInternalSlots($this).value,
          { nested: true },
        ),
      opts,
    );
  }

  /**
   * https://www.w3.org/TR/css-typed-om-1/#serialize-a-cssmathvalue
   *
   * To serialize a CSSMathValue `this`, with optional arguments `nested`, a
   * boolean (defaulting to false if unspecified), `paren-less`, a boolean
   * (defaulting to false if unspecified), perform the following steps.
   *
   * 1. Let `s` initially be the empty string.
   *
   * ...
   *
   * 5. Otherwise, if `this` is a CSSMathProduct:
   *
   *    1. If `paren-less` is true, continue to the next step; otherwise,
   *       if `nested` is true, append "(" to `s`; otherwise, append "calc("
   *       to `s`.
   *
   *    2. Serialize the first item in `this`’s values internal slot with
   *       `nested` set to true, and append the result to `s`.
   *
   *    3. For each `arg` in `this`’s values internal slot beyond the first:
   *
   *       1. If `arg` is a CSSMathInvert, append " / " to `s`, then
   *          serialize `arg`’s value internal slot with `nested` set to true,
   *          and append the result to `s`.
   *
   *       2. Otherwise, append " * " to `s`, then serialize `arg`
   *          with `nested` set to true, and append the result to `s`.
   *
   *     4. If `paren-less` is false, append ")" to `s`,
   *
   *     5. Return `s`.
   */
  protected serializeMathProduct(
    $this: NumMathProduct,
    opts: ImplSerializeMathOpts = {},
  ): string {
    const { impl } = this;
    const { values } = impl.getMathVariadicInternalSlots($this);

    let s = this.serializeNumericValue(values[0], { nested: true });

    for (let i = 1; i < values.length; i++) {
      const arg = values[i];

      if (arg instanceof impl.CSSMathInvert) {
        s +=
          " / " +
          this.serializeNumericValue(
            impl.getMathUnaryInternalSlots(arg).value,
            { nested: true },
          );
      } else {
        s += " * " + this.serializeNumericValue(arg, { nested: true });
      }
    }

    return this.parens(s, opts);
  }

  /**
   * https://www.w3.org/TR/css-typed-om-1/#serialize-a-cssmathvalue
   *
   * To serialize a CSSMathValue `this`, with optional arguments `nested`, a
   * boolean (defaulting to false if unspecified), `paren-less`, a boolean
   * (defaulting to false if unspecified), perform the following steps.
   *
   * 1. Let `s` initially be the empty string.
   *
   * ...
   *
   * 3. Otherwise, if `this` is a CSSMathSum:
   *
   *    1. If `paren-less` is true, continue to the next step; otherwise,
   *       if `nested` is true, append "(" to `s`; otherwise, append "calc("
   *       to `s`.
   *
   *    2. Serialize the first item in `this`’s values internal slot with
   *       `nested` set to true, and append the result to `s`.
   *
   *    3. For each `arg` in `this`’s values internal slot beyond the first:
   *
   *       1. If `arg` is a CSSMathNegate, append " - " to `s`, then
   *          serialize `arg`’s value internal slot with `nested` set to true,
   *          and append the result to `s`.
   *
   *       2. Otherwise, append " + " to `s`, then serialize `arg`
   *          with `nested` set to true, and append the result to `s`.
   *
   *    4. If `paren-less` is false, append ")" to `s`,
   *
   *    5. Return `s`.
   */
  protected serializeMathSum(
    value: NumMathSum,
    opts: ImplSerializeMathOpts = {},
  ): string {
    const { impl } = this;
    const { values } = impl.getMathVariadicInternalSlots(value);

    let s = this.serializeNumericValue(values[0], { nested: true });

    for (let i = 1; i < values.length; i++) {
      const arg = values[i];

      if (arg instanceof impl.CSSMathNegate) {
        s +=
          " - " +
          this.serializeNumericValue(
            impl.getMathUnaryInternalSlots(arg).value,
            { nested: true },
          );
      } else {
        s += " + " + this.serializeNumericValue(arg, { nested: true });
      }
    }

    return this.parens(s, opts);
  }

  /**
   * A base-ten number using digits 0-9 (U+0030 to U+0039) in the shortest
   * form possible, using "." to separate decimals (if any), rounding the
   * value if necessary to not produce more than 6 decimals, preceded
   * by "-" (U+002D) if it is negative.
   */
  protected serializeNumber(value: number): string {
    /* TODO: move this code to the css implementation package
     *
     * Don't forget:
     *  Infinity -> calc(infinity * 1<unit>)
     *  NaN -> calc(nan * 1<unit>)
     */
    const trunc = Math.trunc(assert(value, isFiniteNumber, "non-finite value"));

    return (trunc + Math.round((value - trunc) * 1e6) / 1e6 + 0).toString();
  }
}
