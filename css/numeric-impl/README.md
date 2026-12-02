# `@positron/css-numeric-impl`

Modular implementation of the CSS Typed OM numeric value hierarchy (`CSS`,
`CSSUnitValue`, `CSSNumericValue`, `CSSMathValue`, and math expression
subclasses).

## Architecture

The package decomposes CSS Typed OM numeric operations into independent,
replaceable segments assembled via the {@link Numeric} dependency-injection
facade:

- **Storage & Registry**: `WeakMap`-backed internal slots (`NumericStorage`,
  `NumericRegistry`).
- **Type Algebra**: Base type exponent and `percentHint` resolution (`TypeMap`,
  `NumericType`).
- **Arithmetic & Comparison**: Variadic reduction and structural equality
  (`NumericValue`, `NumericComparer`).
- **Conversion & Serialization**: Unit conversion, sum reduction, and CSSOM
