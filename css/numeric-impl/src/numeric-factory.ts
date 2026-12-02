import type {
  NumMathOperator,
  NumNumberish,
  NumNumericArray,
  NumNumericType,
  NumNumericValue,
  NumUnitValue,
} from "./@x/css-numeric-types";
import type { Classes } from "./classes/classes";
import type { FactoryImpl } from "./factory/factory-impl";
import { NumericStorage } from "./numeric-storage";

const storage = new NumericStorage<FactoryImpl, Classes>();

/**
 * The {@link NumericFactory} function creates and caches the set of CSS
 * Typed OM numeric value classes bound to the given `impl` facade.
 *
 * @param impl - The numeric implementation facade.
 *
 * @returns An object containing the constructed CSS Typed OM classes.
 *
 * @public
 */
export function NumericFactory(impl: FactoryImpl): Classes {
  return storage.get(impl, () => {
    /**
     * The `CSSNumericValue` local abstract class represents the base class
     * for all CSS Typed OM numeric values.
     */
    abstract class CSSNumericValue {
      public static parse(cssText: string): CSSNumericValue {
        return impl.parse(cssText);
      }

      public add(...values: NumNumberish[]): CSSNumericValue {
        return impl.addNumericValues(this, ...values);
      }

      public div(...values: NumNumberish[]): CSSNumericValue {
        return impl.divNumericValues(this, ...values);
      }

      public equals(...values: NumNumberish[]): boolean {
        return impl.equalsNumericValue(this, ...values);
      }

      public max(...values: NumNumberish[]): CSSNumericValue {
        return impl.maxNumericValues(this, ...values);
      }

      public min(...values: NumNumberish[]): CSSNumericValue {
        return impl.minNumericValues(this, ...values);
      }

      public mul(...values: NumNumberish[]): CSSNumericValue {
        return impl.mulNumericValues(this, ...values);
      }

      public sub(...values: NumNumberish[]): CSSNumericValue {
        return impl.subNumericValues(this, ...values);
      }

      public to(unit: string): NumUnitValue {
        return impl.toUnitValue(this, unit);
      }

      public toString(): string {
        return impl.serializeNumericValue(this);
      }

      public toSum(...units: string[]): CSSMathSum {
        return impl.toMathSum(this, ...units);
      }

      public type(): NumNumericType {
        return impl.getNumericValueType(this);
      }
    }

    /**
     * The `CSSMathValue` local abstract class represents complex CSS math
     * expressions.
     */
    abstract class CSSMathValue extends CSSNumericValue {
      public get operator(): NumMathOperator {
        return impl.getMathValueOperator(this);
      }
    }

    /**
     * The `CSSMathClamp` local class represents a CSS `clamp()` function
     * expression.
     */
    class CSSMathClamp extends CSSMathValue {
      public get lower(): NumNumericValue {
        return impl.getMathClampInternalSlots(this).lower;
      }

      public get upper(): NumNumericValue {
        return impl.getMathClampInternalSlots(this).upper;
      }

      public get value(): NumNumericValue {
        return impl.getMathClampInternalSlots(this).value;
      }

      public constructor(
        lower: NumNumberish,
        value: NumNumberish,
        upper: NumNumberish,
      ) {
        super();

        impl.initMathClamp(this, lower, value, upper);
      }
    }

    /**
     * The `CSSMathUnary` local abstract class represents a unary CSS math
     * operation.
     */
    abstract class CSSMathUnary extends CSSMathValue {
      public get value(): NumNumericValue {
        return impl.getMathUnaryInternalSlots(this).value;
      }
    }

    /**
     * The `CSSMathInvert` local class represents the multiplicative inverse of
     * a CSS numeric value.
     */
    class CSSMathInvert extends CSSMathUnary {
      public constructor(arg: NumNumberish) {
        super();

        impl.initMathInvert(this, arg);
      }
    }

    /**
     * The `CSSMathNegate` local class represents the additive negation of a
     * CSS numeric value.
     */
    class CSSMathNegate extends CSSMathUnary {
      public constructor(arg: NumNumberish) {
        super();

        impl.initMathNegate(this, arg);
      }
    }

    /**
     * The `CSSMathVariadic` local abstract class represents a variadic CSS
     * math operation.
     */
    abstract class CSSMathVariadic extends CSSMathValue {
      public get values(): NumNumericArray {
        return impl.getMathVariadicInternalSlots(this).values;
      }
    }

    /**
     * The `CSSMathMax` local class represents a CSS `max()` function
     * expression.
     */
    class CSSMathMax extends CSSMathVariadic {
      public constructor(...args: NumNumberish[]) {
        super();
        impl.initMathMax(this, args);
      }
    }

    /**
     * The `CSSMathMin` local class represents a CSS `min()` function
     * expression.
     */
    class CSSMathMin extends CSSMathVariadic {
      public constructor(...args: NumNumberish[]) {
        super();
        impl.initMathMin(this, args);
      }
    }

    /**
     * The `CSSMathProduct` local class represents a product of CSS numeric
     * values.
     */
    class CSSMathProduct extends CSSMathVariadic {
      public constructor(...args: NumNumberish[]) {
        super();
        impl.initMathProduct(this, args);
      }
    }

    /**
     * The `CSSMathSum` local class represents a sum of CSS numeric values.
     */
    class CSSMathSum extends CSSMathVariadic {
      public constructor(...args: NumNumberish[]) {
        super();
        impl.initMathSum(this, args);
      }
    }

    /**
     * The `CSSUnitValue` local class represents a single numeric value with an
     * associated unit.
     */
    class CSSUnitValue extends CSSNumericValue {
      public get unit(): string {
        return impl.getUnitValueInternalSlots(this).unit;
      }

      public get value(): number {
        return impl.getUnitValueInternalSlots(this).value;
      }

      public set value(value: number) {
        impl.setUnitValueInternalValue(this, value);
      }

      public constructor(value: number, unitLike: string) {
        super();

        impl.initUnitValue(this, value, unitLike);
      }
    }

    return {
      CSSMathClamp,
      CSSMathInvert,
      CSSMathMax,
      CSSMathMin,
      CSSMathNegate,
      CSSMathProduct,
      CSSMathSum,
      CSSMathUnary,
      CSSMathValue,
      CSSMathVariadic,
      CSSNumericValue,
      CSSUnitValue,
    };
  });
}
