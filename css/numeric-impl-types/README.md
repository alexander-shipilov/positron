# `@positron/css-numeric-impl-types`

The `@positron/css-numeric-impl-types` package defines the internal TypeScript
contracts, slot layouts, type-algebra interfaces, and runtime environment
abstractions required to implement a W3C CSS Typed OM Level 1 numeric engine.

It acts as the bridge between the public WebIDL-aligned interfaces in
`@positron/css-numeric-types` and the concrete runtime implementation,
re-exporting all public numeric types alongside internal engine contracts.

## Overview

- **Engine & Runtime Contracts (`CssNumericImpl`, `Numeric`, `CssNumericClasses`)**:
  Aggregates constructor dictionaries (`CSSUnitValue`, `CSSMathSum`, etc.),
  `CSS.*` unit factory helpers, and all internal specification algorithms into
  a unified runtime environment contract.
- **Object Construction (`CssNumericImplConstructor`)**:
  Defines internal slot construction routines (`constructUnitValue`,
  `constructMathSum`, `constructMathProduct`, `constructMathMin`,
  `constructMathMax`, `constructMathNegate`, `constructMathInvert`,
  `constructMathClamp`).
- **NumericRegistry Operations & Rectification (`CssNumericImplCore`)**:
  Combines slot access and type algebra with CSS numberish value
  rectification (`rectifyNumericValue`).
- **Internal Slot Access & Layouts (`CssNumericImplSlots`, `*Slots`)**:
  Defines typed slot lookup contracts (`getInternal`) and internal slot
  layouts for `UnitValue`, `MathUnary`, `MathVariadic`, and
  `MathClamp` instances.
- **TypeMap Algebra & Unit Maps (`CssNumericImplType`, `TypeMap`,
  `UnitMap`)**: Models internal ordered maps of base types and
  unit exponents, percent hint resolution, and type addition, multiplication,
  and inversion algorithms.
- **Value Operations (`CssNumericValueImpl`, `CssMathValueImpl`)**:
  Specifies internal contracts for numeric arithmetic (`add`, `sub`, `mul`,
  `div`, `min`, `max`, `negate`, `invert`), structural equality comparison,
  unit conversion (`to`, `toSum`, `createSumValue`), and math operator
  inspection.
- **Parsing & Serialization (`CssNumericImplParser`, `CssNumericImplSerializer`)**:
  Defines CSS numeric expression parsing (`parse`) and canonical `calc()` /
  unit serialization (`serializeNumericValue`, `serializeMathValue`,
  `serializeUnitValue`) with range-clamping and nesting options.
- **Unit & Math Helper Types (`CssNumericUnit`, `MathUnary`, `MathVariadic`)**:
  Provides extended internal unit identifiers (`"number"`, `"percent"`,
  `CssUnit`), percent token literals (`"%"`), and structural groupings for
  unary and variadic math nodes.