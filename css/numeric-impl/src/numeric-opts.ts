import type { ComparerClass } from "./comparer/comparer-class";
import type { ConverterClass } from "./converter/converter-class";
import type { ConverterOpts } from "./converter/converter-opts";
import type { Factory } from "./factory/factory";
import type { HelpersClass } from "./helpers/helpers-class";
import type { MathValueClass } from "./math-value/math-value-class";
import type { ParserClass } from "./parser/parser-class";
import type { RegistryClass } from "./registry/registry-class";
import type { RegistryOpts } from "./registry/registry-opts";
import type { SerializerClass } from "./serializer/serializer-class";
import type { TypeClass } from "./type/type-class";
import type { TypeOpts } from "./type/type-opts";
import type { ValueClass } from "./value/value-class";

/**
 * @public
 */
export interface NumericOpts extends ConverterOpts, RegistryOpts, TypeOpts {
  /**
   * The {@link NumericOpts.Comparer} read-only property specifies the
   * constructor for the equality comparison segment.
   */
  readonly Comparer: ComparerClass;

  /**
   * The {@link NumericOpts.Converter} read-only property specifies the
   * constructor for the unit conversion and sum-reduction segment.
   */
  readonly Converter: ConverterClass;

  /**
   * The {@link NumericOpts.CSS} read-only property specifies the constructor
   * for the `CSS.<unit>(value)` helper factory object.
   */
  readonly CSS: HelpersClass;

  /**
   * The {@link NumericOpts.Factory} read-only property specifies the factory
   * function that creates bound `CSSNumericValue` class constructors.
   */
  readonly Factory: Factory;

  /**
   * The {@link NumericOpts.NumericValue} read-only property specifies the
   * constructor for the numeric arithmetic segment.
   */
  readonly MathValue: MathValueClass;

  /**
   * The {@link NumericOpts} interface defines the dependency injection
   * configuration passed to the {@link @positron/utils#Numeric} facade
   * constructor.
   */
  readonly NumericValue: ValueClass;

  /**
   * The {@link NumericOpts.Parser} read-only property specifies the
   * constructor for the CSS numeric string parser segment.
   */
  readonly Parser: ParserClass;

  /**
   * The {@link NumericOpts.Registry} read-only property specifies the
   * constructor for the registry segment.
   */
  readonly Registry: RegistryClass;

  /**
   * The {@link NumericOpts.Serializer} read-only property specifies the
   * constructor for the CSS serialization segment.
   */
  readonly Serializer: SerializerClass;

  /**
   * The {@link NumericOpts.Type} read-only property specifies the
   * constructor for the type-operations segment.
   */
  readonly Type: TypeClass;
}
