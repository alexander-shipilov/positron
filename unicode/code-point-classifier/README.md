# `@positron/unicode-code-point-classifier`

Fast bitmask-based Unicode `CodePoint` classification tables for lexers and
parsers.

## Features

- **Up to 32 bitmask categories**: Combines overlapping or disjoint ranges into
  a single 32-bit signed integer mask per code point.
- **Hybrid `Int32Array` lookup**: `O(1)` direct table indexing for ASCII
  (`0x00..0x7F`) and binary search over compressed boundary pairs for
  non-ASCII (`>= 0x80`).

## Usage

```ts
import type { CodePointRange } from "@positron/unicode-code-point-classifier";
import { toCodePoint } from "@positron/unicode-code-point";
import { CodePointClassifier } from "@positron/unicode-code-point-classifier";

const DIGIT: CodePointRange[] = [[0x0030, 0x0039]];
const LETTER: CodePointRange[] = [
  [0x0041, 0x005a],
  [0x0061, 0x007a],
];

const classifier = new CodePointClassifier(
  new Map([
    ["Digit", DIGIT],
    ["Letter", LETTER],
  ]),
);

const { Digit, Letter } = classifier.masks;
const five = toCodePoint(0x0035); // '5'

classifier.has(five, "Digit"); // true
classifier.has(five, "Letter"); // false
classifier.matches(five, Digit | Letter); // true
classifier.getMask(five) === Digit; // true
```
