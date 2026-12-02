import { describe, expect, it } from "@jest/globals";

import type { UnitValue } from "@positron/css-numeric-types";

import {
  CSS,
  CSSMathClamp,
  CSSMathInvert,
  CSSMathMax,
  CSSMathMin,
  CSSMathNegate,
  CSSMathProduct,
  CSSMathSum,
  CSSUnitValue,
} from "../index";

import {
  assertStyleValueEquals,
  assertThrowsDomSyntaxError,
  createSimpleNumericValue,
  WPT_ALL_UNITS,
  WPT_UNIT_GROUPS,
} from "./wpt-harness";

describe("WPT css-typed-om/stylevalue-subclasses/numeric-objects", () => {
  describe("[WPT-UNIT-VALUE]: CSSUnitValue construction and mutation", () => {
    it("should construct CSSUnitValue for every WPT unit in lower and \
        upper case", () => {
      for (const unit of WPT_ALL_UNITS) {
        const lower = new CSSUnitValue(10, unit);
        const upper = new CSSUnitValue(10, unit.toUpperCase());

        expect(lower.value).toBe(10);
        expect(lower.unit).toBe(unit);
        expect(upper.unit).toBe(unit);
      }

      const percentToken = new CSSUnitValue(25, "%");
      expect(percentToken.value).toBe(25);
      expect(percentToken.unit).toBe("percent");
    });

    it("should throw TypeError on invalid units or non-finite values", () => {
      for (const invalidUnit of ["", "foo", "px ", " px", "10px", "rem%"]) {
        expect(() => new CSSUnitValue(1, invalidUnit)).toThrow(TypeError);
      }

      for (const nonFinite of [
        Number.NaN,
        Number.POSITIVE_INFINITY,
        Number.NEGATIVE_INFINITY,
      ]) {
        expect(() => new CSSUnitValue(nonFinite, "px")).toThrow(TypeError);

        const uv = new CSSUnitValue(1, "px");
        expect(() => {
          uv.value = nonFinite;
        }).toThrow(TypeError);
      }
    });
  });

  describe("[WPT-VARIADIC]: add, sub, mul, div, min, max", () => {
    it("should collapse identical units across all WPT unit groups", () => {
      for (const unit of WPT_ALL_UNITS) {
        const a = createSimpleNumericValue(10, unit);
        const b = createSimpleNumericValue(5, unit);

        assertStyleValueEquals(a.add(b), createSimpleNumericValue(15, unit));
        assertStyleValueEquals(a.sub(b), createSimpleNumericValue(5, unit));
        assertStyleValueEquals(a.min(b), createSimpleNumericValue(5, unit));
        assertStyleValueEquals(a.max(b), createSimpleNumericValue(10, unit));
      }
    });

    it("should coerce plain numbers to `number` unit in variadic methods", () => {
      assertStyleValueEquals(CSS.number(2).add(3, 4), CSS.number(9));
      assertStyleValueEquals(CSS.number(10).sub(3, 2), CSS.number(5));
      assertStyleValueEquals(CSS.number(2).mul(3, 4), CSS.number(24));
      assertStyleValueEquals(CSS.number(24).div(3, 2), CSS.number(4));
      assertStyleValueEquals(CSS.number(5).min(2, 8), CSS.number(2));
      assertStyleValueEquals(CSS.number(5).max(2, 8), CSS.number(8));
    });

    it("should flatten receiver CSSMathSum and CSSMathProduct while keeping \
        nested argument expressions wrapped", () => {
      const flatSum = new CSSMathSum(CSS.px(1), CSS.em(2)).add(CSS.rem(3));
      assertStyleValueEquals(
        flatSum,
        new CSSMathSum(CSS.px(1), CSS.em(2), CSS.rem(3)),
      );
      expect(flatSum.toString()).toBe("calc(1px + 2em + 3rem)");

      const nestedSum = CSS.px(1).add(new CSSMathSum(CSS.em(2), CSS.rem(3)));
      expect(nestedSum.toString()).toBe("calc(1px + (2em + 3rem))");

      const flatProd = new CSSMathProduct(CSS.px(2), CSS.em(3)).mul(CSS.vh(4));
      assertStyleValueEquals(
        flatProd,
        new CSSMathProduct(CSS.px(2), CSS.em(3), CSS.vh(4)),
      );
      expect(flatProd.toString()).toBe("calc(2px * 3em * 4vh)");
    });

    it("should unwrap double negation and double inversion", () => {
      const negUnit = new CSSMathNegate(CSS.px(5));
      assertStyleValueEquals(CSS.px(10).sub(negUnit), CSS.px(15));

      const negSum = new CSSMathNegate(CSS.px(1).add(CSS.em(2)));
      assertStyleValueEquals(
        CSS.rem(3).sub(negSum),
        new CSSMathSum(CSS.rem(3), new CSSMathSum(CSS.px(1), CSS.em(2))),
      );

      const invUnit = new CSSMathInvert(CSS.px(2));
      assertStyleValueEquals(
        CSS.em(4).div(invUnit),
        new CSSMathProduct(CSS.em(4), CSS.px(2)),
      );
    });

    it("should throw SyntaxError when variadic constructors receive no \
        arguments", () => {
      assertThrowsDomSyntaxError(() => new CSSMathSum());
      assertThrowsDomSyntaxError(() => new CSSMathProduct());
      assertThrowsDomSyntaxError(() => new CSSMathMin());
      assertThrowsDomSyntaxError(() => new CSSMathMax());
    });

    it("should throw RangeError when dividing by zero number", () => {
      expect(() => CSS.px(10).div(0)).toThrow(RangeError);
      expect(() => CSS.px(10).div(-0)).toThrow(RangeError);
      expect(() => CSS.px(10).div(CSS.number(0))).toThrow(RangeError);
      expect(() => CSS.px(10).div(2, 0)).toThrow(RangeError);
    });
  });

  describe("[WPT-TO]: .to(unit) and .toSum(...units)", () => {
    it("should convert between all pairs of compatible WPT units", () => {
      const compatibleGroups = [
        WPT_UNIT_GROUPS.angle,
        WPT_UNIT_GROUPS.frequency,
        WPT_UNIT_GROUPS.length,
        WPT_UNIT_GROUPS.resolution,
        WPT_UNIT_GROUPS.time,
      ];

      for (const group of compatibleGroups) {
        for (const fromUnit of group) {
          for (const toUnit of group) {
            const source = createSimpleNumericValue(10, fromUnit);
            const converted = source.to(toUnit);
            const roundTrip = converted.to(fromUnit);

            expect(converted.unit).toBe(toUnit);
            assertStyleValueEquals(roundTrip, source, 1e-6);
          }
        }
      }
    });

    it("should throw SyntaxError before TypeError when target unit is \
        invalid", () => {
      const unconvertibleSum = CSS.px(10).add(CSS.em(20));

      assertThrowsDomSyntaxError(() => unconvertibleSum.to("not-a-unit"));
      assertThrowsDomSyntaxError(() => unconvertibleSum.toSum("not-a-unit"));
      assertThrowsDomSyntaxError(() => CSS.px(10).to(""));
    });

    it("should throw TypeError when converting incompatible units or \
        multi-term sums via .to()", () => {
      expect(() => CSS.px(10).to("deg")).toThrow(TypeError);
      expect(() => CSS.px(10).to("em")).toThrow(TypeError);
      expect(() => CSS.em(10).to("rem")).toThrow(TypeError);
      expect(() => CSS.percent(50).to("px")).toThrow(TypeError);
      expect(() => CSS.px(10).add(CSS.em(5)).to("px")).toThrow(TypeError);
      expect(() => CSS.px(10).mul(CSS.px(2)).to("px")).toThrow(TypeError);
    });

    it("should reduce and sort terms in .toSum() by unit code points", () => {
      const expr = new CSSMathSum(
        CSS.px(10),
        CSS.in(1),
        CSS.em(2),
        CSS.percent(50),
        CSS.rem(1),
      );
      const sum = expr.toSum();

      assertStyleValueEquals(
        sum,
        new CSSMathSum(CSS.em(2), CSS.percent(50), CSS.px(106), CSS.rem(1)),
      );
    });

    it("should preserve zero-valued sum items when terms cancel out", () => {
      const zeroPx = new CSSMathSum(CSS.px(10), CSS.px(-10));
      const sum = zeroPx.toSum();

      assertStyleValueEquals(sum, new CSSMathSum(CSS.px(0)));
      expect(sum.to("px").value).toBe(0);
    });

    it("should distribute compatible units into requested .toSum() \
        targets", () => {
      const expr = CSS.in(1).add(CSS.px(96), CSS.em(3));
      const sum = expr.toSum("cm", "em", "px");

      expect(sum.values.length).toBe(3);
      expect((sum.values[0] as UnitValue).unit).toBe("cm");
      expect((sum.values[0] as UnitValue).value).toBeCloseTo(5.08, 6);
      assertStyleValueEquals(sum.values[1], CSS.em(3));
      assertStyleValueEquals(sum.values[2], CSS.px(0));
    });
  });

  describe("[WPT-TYPE]: .type() algebra and percentHint", () => {
    it("should track percentHint across addition, multiplication, and \
        clamping", () => {
      const hinted = CSS.px(10).add(CSS.percent(50));
      expect(hinted.type()).toEqual({
        length: 1,
        percentHint: "length",
      });

      const productWithPercent = CSS.px(10).mul(CSS.percent(50));
      expect(productWithPercent.type()).toEqual({
        length: 1,
        percent: 1,
      });

      const resolvedProduct = productWithPercent.add(CSS.px(5).mul(CSS.em(2)));
      expect(resolvedProduct.type()).toEqual({
        length: 2,
        percentHint: "length",
      });

      const clamp = new CSSMathClamp(CSS.px(10), CSS.percent(50), CSS.em(5));
      expect(clamp.type()).toEqual({
        length: 1,
        percentHint: "length",
      });
    });

    it("should throw TypeError when percentHints conflict", () => {
      const lengthPercent = CSS.px(10).add(CSS.percent(50));
      const anglePercent = CSS.deg(10).add(CSS.percent(50));

      expect(() => lengthPercent.mul(anglePercent)).toThrow(TypeError);
      expect(() => lengthPercent.add(anglePercent)).toThrow(TypeError);
    });
  });

  describe("[WPT-SERIALIZE]: CSSOM calc() serialization and .equals()", () => {
    it("should serialize complex nested math expressions per spec", () => {
      expect(new CSSMathNegate(CSS.px(10)).toString()).toBe("calc(-10px)");
      expect(new CSSMathInvert(CSS.px(10)).toString()).toBe("calc(1 / 10px)");
      expect(
        new CSSMathSum(CSS.px(10), new CSSMathNegate(CSS.em(2))).toString(),
      ).toBe("calc(10px - 2em)");
      expect(
        new CSSMathProduct(CSS.px(10), new CSSMathInvert(CSS.em(2))).toString(),
      ).toBe("calc(10px / 2em)");
      expect(
        new CSSMathClamp(
          CSS.px(10).add(CSS.em(1)),
          CSS.percent(50),
          CSS.px(100),
        ).toString(),
      ).toBe("clamp(10px + 1em, 50%, 100px)");
    });

    it("should return true for .equals() with no arguments and check all \
        variadic arguments", () => {
      expect(CSS.px(10).equals()).toBe(true);
      expect(CSS.px(10).equals(CSS.px(10), CSS.px(10))).toBe(true);
      expect(CSS.px(10).equals(CSS.px(10), CSS.px(11))).toBe(false);
      expect(CSS.px(10).equals(10)).toBe(false);
    });
  });
});
