# `@positron/css-numeric`

Isomorphic, spec-compliant CSS Typed OM Level 1 numeric value hierarchy (`CSS`,
`CSSUnitValue`, `CSSNumericValue`, `CSSMathValue`, and math expression
subclasses).

## Usage

```ts
import {
  CSS,
  CSSMathClamp,
  CSSMathSum,
  CSSUnitValue,
} from "@positron/css-numeric";

const width = CSS.px(100);
const margin = new CSSUnitValue(2, "em");

// Arithmetic & unit conversion
const total = CSS.in(1).add(CSS.px(4)); // 100px
total.to("px").value; // 100

// Mixed-unit math expressions & serialization
const expr = width.add(margin);
expr instanceof CSSMathSum; // true
expr.toString(); // "calc(100px + 2em)"

// Type inspection with percentHint
CSS.px(10).add(CSS.percent(50)).type();
// { length: 1, percentHint: "length" }

// Clamping & reduction
const clamped = new CSSMathClamp(CSS.px(10), CSS.in(1), CSS.px(50));
clamped.to("px").value; // 50
```
