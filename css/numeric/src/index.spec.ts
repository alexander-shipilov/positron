import { describe, expect, it } from "@jest/globals";

import {
  CSS,
  CSSMathClamp,
  CSSMathInvert,
  CSSMathMax,
  CSSMathMin,
  CSSMathNegate,
  CSSMathProduct,
  CSSMathSum,
  CSSMathValue,
  CSSNumericValue,
  CSSUnitValue,
} from "./index";

describe("package @positron/css-numeric", () => {
  describe("CSSUnitValue & CSS.* helpers", () => {
    it("should create `CSSUnitValue` instances with normalized units and \
        values", () => {
      const px = CSS.px(10);
      expect(px).toBeInstanceOf(CSSUnitValue);
      expect(px).toBeInstanceOf(CSSNumericValue);
      expect(px.value).toBe(10);
      expect(px.unit).toBe("px");

      const upper = new CSSUnitValue(2.5, "REM");
      expect(upper.value).toBe(2.5);
      expect(upper.unit).toBe("rem");

      const pct = new CSSUnitValue(50, "%");
      expect(pct.unit).toBe("percent");
      expect(CSS.percent(50).equals(pct)).toBe(true);

      const negZero = CSS.px(-0);
      expect(Object.is(negZero.value, 0)).toBe(true);
    });

    it("should allow mutating `value` and validate finiteness", () => {
      const px = CSS.px(10);
      px.value = 25;
      expect(px.value).toBe(25);

      px.value = -0;
      expect(Object.is(px.value, 0)).toBe(true);

      expect(() => {
        px.value = Number.NaN;
      }).toThrow(TypeError);
      expect(() => {
        px.value = Number.POSITIVE_INFINITY;
      }).toThrow(TypeError);
    });

    it("should throw `TypeError` for invalid units or non-finite values", () => {
      expect(() => new CSSUnitValue(10, "invalid")).toThrow(TypeError);
      expect(() => new CSSUnitValue(Number.NaN, "px")).toThrow(TypeError);
      expect(() => CSS.px(Number.POSITIVE_INFINITY)).toThrow(TypeError);
    });
  });

  describe(".type()", () => {
    it("should compute base types, powers, and percent hints accurately", () => {
      expect(CSS.number(5).type()).toEqual({});
      expect(CSS.px(10).type()).toEqual({ length: 1 });
      expect(CSS.percent(50).type()).toEqual({ percent: 1 });

      expect(CSS.px(10).mul(CSS.em(2)).type()).toEqual({ length: 2 });
      expect(CSS.px(10).div(CSS.s(2)).type()).toEqual({
        length: 1,
        time: -1,
      });

      expect(CSS.px(10).add(CSS.percent(50)).type()).toEqual({
        length: 1,
        percentHint: "length",
      });

      expect(
        CSS.px(10)
          .mul(CSS.percent(50))
          .add(CSS.px(5).mul(CSS.em(2)))
          .type(),
      ).toEqual({
        length: 2,
        percentHint: "length",
      });
    });

    it("should throw `TypeError` when combining incompatible types", () => {
      expect(() => CSS.px(10).add(CSS.deg(45))).toThrow(TypeError);
      expect(() => CSS.percent(50).add(10)).toThrow(TypeError);
      expect(() => CSS.px(10).add(CSS.percent(50)).add(CSS.deg(90))).toThrow(
        TypeError,
      );
    });
  });

  describe("arithmetic operations (.add, .sub, .mul, .div, .min, .max)", () => {
    it("should collapse same-unit operands into a single `CSSUnitValue`", () => {
      const sum = CSS.px(10).add(CSS.px(20), CSS.px(5));
      expect(sum).toBeInstanceOf(CSSUnitValue);
      expect(sum.equals(CSS.px(35))).toBe(true);

      const diff = CSS.px(30).sub(CSS.px(12));
      expect(diff).toBeInstanceOf(CSSUnitValue);
      expect(diff.equals(CSS.px(18))).toBe(true);

      const min = CSS.cm(3).min(CSS.cm(1), CSS.cm(2));
      expect(min).toBeInstanceOf(CSSUnitValue);
      expect(min.equals(CSS.cm(1))).toBe(true);

      const max = CSS.cm(3).max(CSS.cm(5), CSS.cm(2));
      expect(max).toBeInstanceOf(CSSUnitValue);
      expect(max.equals(CSS.cm(5))).toBe(true);
    });

    it("should return `CSSMathSum` when units differ and flatten nested \
        sums", () => {
      const sum = CSS.px(10).add(CSS.em(2)).add(CSS.percent(50));
      expect(sum).toBeInstanceOf(CSSMathSum);
      expect(sum).toBeInstanceOf(CSSMathValue);
      if (sum instanceof CSSMathSum) {
        expect(sum.operator).toBe("sum");
        expect(sum.values.length).toBe(3);
      }
      expect(sum.toString()).toBe("calc(10px + 2em + 50%)");
    });

    it("should negate operands in `.sub()` properly", () => {
      const diff = CSS.px(10).sub(CSS.em(2), new CSSMathNegate(CSS.rem(3)));
      expect(diff).toBeInstanceOf(CSSMathSum);
      expect(diff.toString()).toBe("calc(10px + -2em + 3rem)");

      const withMathNegate = CSS.px(10).sub(CSS.em(2).add(CSS.rem(3)));
      expect(withMathNegate.toString()).toBe("calc(10px - (2em + 3rem))");
    });

    it("should collapse scalar multiplications and divisions into \
        `CSSUnitValue`", () => {
      const prod = CSS.px(10).mul(2, 3);
      expect(prod).toBeInstanceOf(CSSUnitValue);
      expect(prod.equals(CSS.px(60))).toBe(true);

      const quot = CSS.px(60).div(2, 3);
      expect(quot).toBeInstanceOf(CSSUnitValue);
      expect(quot.equals(CSS.px(10))).toBe(true);
    });

    it("should return `CSSMathProduct` for multi-unit products and \
        divisions", () => {
      const prod = CSS.px(10).mul(CSS.em(2));
      expect(prod).toBeInstanceOf(CSSMathProduct);
      expect(prod.toString()).toBe("calc(10px * 2em)");

      const quot = CSS.px(20).div(CSS.s(4));
      expect(quot).toBeInstanceOf(CSSMathProduct);
      expect(quot.toString()).toBe("calc(20px / 4s)");
    });

    it("should throw `RangeError` when dividing by unitless zero", () => {
      expect(() => CSS.px(10).div(0)).toThrow(RangeError);
      expect(() => CSS.px(10).div(-0)).toThrow(RangeError);
      expect(() => CSS.px(10).div(CSS.number(0))).toThrow(RangeError);
    });
  });

  describe(".to(unit) and .toSum(...units)", () => {
    it("should convert compatible units and math expressions via `.to()`", () => {
      expect(CSS.in(1).to("px").equals(CSS.px(96))).toBe(true);
      expect(CSS.turn(0.5).to("DEG").equals(CSS.deg(180))).toBe(true);

      const expr = CSS.px(96).add(CSS.in(1));
      expect(expr.to("in").equals(CSS.in(2))).toBe(true);
    });

    it("should throw `SyntaxError` for unknown units and `TypeError` for \
        incompatible conversions", () => {
      expect(() => CSS.px(10).to("unknown")).toThrow(SyntaxError);
      expect(() => CSS.px(10).to("deg")).toThrow(TypeError);
      expect(() => CSS.em(2).to("px")).toThrow(TypeError);
    });

    it("should reduce expressions into canonical sorted `CSSMathSum` via \
        `.toSum()`", () => {
      const expr = CSS.in(1).add(CSS.px(4), CSS.em(2));
      const sum = expr.toSum();

      expect(sum).toBeInstanceOf(CSSMathSum);
      expect(sum.toString()).toBe("calc(2em + 100px)");
    });

    it("should convert terms into requested target units via \
        `.toSum(...units)`", () => {
      const expr = CSS.px(192).add(CSS.em(2));
      const sum = expr.toSum("in", "em");

      expect(sum.values[0].equals(CSS.in(2))).toBe(true);
      expect(sum.values[1].equals(CSS.em(2))).toBe(true);

      expect(() => expr.toSum("in")).toThrow(TypeError);
      expect(() => expr.toSum("unknown")).toThrow(SyntaxError);
    });
  });

  describe("CSSMathClamp, CSSMathMin, CSSMathMax & serialization", () => {
    it("should construct, evaluate, and serialize `CSSMathClamp`", () => {
      const clamp = new CSSMathClamp(CSS.px(10), CSS.px(50), CSS.px(30));
      expect(clamp.operator).toBe("clamp");
      expect(clamp.lower.equals(CSS.px(10))).toBe(true);
      expect(clamp.value.equals(CSS.px(50))).toBe(true);
      expect(clamp.upper.equals(CSS.px(30))).toBe(true);
      expect(clamp.toString()).toBe("clamp(10px, 50px, 30px)");
      expect(clamp.to("px").equals(CSS.px(30))).toBe(true);
    });

    it("should serialize nested math expressions with proper parentheses", () => {
      const nested = CSS.px(10)
        .add(CSS.em(2))
        .mul(new CSSMathInvert(CSS.number(4)));

      expect(nested.toString()).toBe("calc((10px + 2em) / 4)");

      const minMax = new CSSMathMin(
        CSS.px(10).add(CSS.em(1)),
        new CSSMathMax(CSS.px(20), CSS.rem(2)),
      );
      expect(minMax.toString()).toBe("min(10px + 1em, max(20px, 2rem))");
    });

    it("should throw `SyntaxError` when variadic math constructors receive \
        no arguments", () => {
      expect(() => new CSSMathSum()).toThrow(SyntaxError);
      expect(() => new CSSMathProduct()).toThrow(SyntaxError);
      expect(() => new CSSMathMin()).toThrow(SyntaxError);
      expect(() => new CSSMathMax()).toThrow(SyntaxError);
    });
  });

  describe(".equals(...values)", () => {
    it("should perform structural equality checks without unit conversion", () => {
      expect(CSS.px(10).equals(CSS.px(10), new CSSUnitValue(10, "PX"))).toBe(
        true,
      );
      expect(CSS.in(1).equals(CSS.px(96))).toBe(false);
      expect(CSS.number(5).equals(5)).toBe(true);

      const sum1 = CSS.px(1).add(CSS.em(2));
      const sum2 = CSS.px(1).add(CSS.em(2));
      const sum3 = CSS.em(2).add(CSS.px(1));

      expect(sum1.equals(sum2)).toBe(true);
      expect(sum1.equals(sum3)).toBe(false);
    });
  });
});
