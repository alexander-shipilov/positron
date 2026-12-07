# `@positron/identifier`

ECMAScript identifier validation, reserved keyword checks, and nominal
`Identifier` types.

## Usage

```ts
import {
  isIdentifier,
  isIdentifierString,
  NOT_IDENTIFIERS,
  toIdentifier,
} from "@positron/identifier";

// Validate identifier syntax (ignoring reserved words)
isIdentifierString("class"); // true
isIdentifierString("foo_1\$"); // true
isIdentifierString("123abc"); // false

// Check full identifier validity (syntax + reserved words)
isIdentifier("foo_1\$"); // true (narrows type to `Identifier`)
isIdentifier("class"); // false
NOT_IDENTIFIERS.has("await"); // true

// Convert string to nominal `Identifier` or throw `SyntaxError`
const id = toIdentifier("myVar");
```
