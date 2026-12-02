# `@positron/code-point`

Unicode code point utilities and fast bitmask-based character classification
table builders for lexers and parsers.

## Features

- **Nominal `Code` type**: Compile-time guarantee that code point values are
  validated integers within `[0, 0x10FFFF]`.
- **Up to 32 bitmask categories**: Combine multiple character classes into a
  single 32-bit integer mask and check them with bitwise operations.
- **Fast hybrid lookup**: `O(1)` direct `Int32Array` indexing for ASCII
  (`0x00..0x7F`) and binary search over compressed `Int32Array` range
  boundaries for non-ASCII (`>= 0x80`).
- **UTF-16 aware**: Built-in surrogate pair length calculation (`1` or `2` code
  units) and safe string extraction via `codePointAt`.

## Usage

```ts
import type { CodeRange } from "@positron/code-point";
import {
  AbstractCodePoint,
  codePointAt,
  compileCodePointFlags,
  toCode,
} from "@positron/code-point";

const DIGIT: CodeRange[] = [[0x0030, 0x0039]];

const LETTER: CodeRange[] = [
  [0x0041, 0x005a],
  [0x0061, 0x007a],
];

const [Flags, getFlags] = compileCodePointFlags(
new Map([
  ["Digit", DIGIT],
  ["Letter", LETTER],
]),
);

class CustomCodePoint extends AbstractCodePoint {
  #flags?: number;

  protected get flags(): number {
    return (this.#flags ??= getFlags(this.value));
  }

  public get isDigit(): boolean {
    return (this.flags & Flags.Digit) !== 0;
  }

  public get isLetter(): boolean {
    return (this.flags & Flags.Letter) !== 0;
  }

  public get isAlphanumeric(): boolean {
    return (this.flags & (Flags.Digit | Flags.Letter)) !== 0;
  }
}

const point = new CustomCodePoint(toCode(0x0035)); // '5'
point.isDigit; // true
point.isLetter; // false
point.isAlphanumeric; // true
point.length; // 1
point.toString(); // "5"

const emoji = codePointAt("a😀b", 1, (code) => new CustomCodePoint(code));
emoji?.length; // 2
emoji?.toString(); // "😀"
```
