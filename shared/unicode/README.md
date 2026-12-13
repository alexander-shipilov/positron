# `@positron/unicode`

Nominal Unicode `CodePoint` types, `Character` / `GenericCharacter`
wrappers, UTF-16 scalar utilities, and bitmask `Classifier` lookup tables for
lexers and parsers.

## CodePoint

### Usage

```ts
import {
  codePointAt,
  getCodePointLength,
  toCodePoint,
} from "@positron/unicode";

const ascii = toCodePoint(0x0041); // 'A'
getCodePointLength(ascii); // 1

const emoji = codePointAt("a😀b", 1); // 0x1f600
if (emoji !== undefined) {
  getCodePointLength(emoji); // 2
}
```

## Classifier

Fast bitmask-based Unicode `CodePoint` classification tables for lexers and
parsers.

### Features

- **Up to 32 bitmask categories**: Combines overlapping or disjoint
  `ClassifierRange` definitions into a single 32-bit signed integer mask per
  code point.
- **Hybrid `Int32Array` lookup**: `O(1)` direct table indexing for ASCII
  (`0x00..0x7F`) and binary search over sorted boundary pairs for non-ASCII
  (`>= 0x80`).

### Usage

```ts
import type { ClassifierRange } from "@positron/unicode";
import { Classifier, toCodePoint } from "@positron/unicode";

const DIGIT: ClassifierRange[] = [[0x0030, 0x0039]];
const LETTER: ClassifierRange[] = [
  [0x0041, 0x005a],
  [0x0061, 0x007a],
];

const classifier = new Classifier(
  new Map([
    ["Digit", DIGIT],
    ["Letter", LETTER],
  ]),
);

const { Digit, Letter } = classifier.MASKS;
const five = toCodePoint(0x0035); // '5'

classifier.matches(five, Digit); // true
classifier.matches(five, Letter); // false
classifier.matches(five, Digit | Letter); // true
```
