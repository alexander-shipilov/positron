# `@positron/unicode-code-point`

Nominal Unicode `CodePoint` types, UTF-16 scalar utilities, and a sequential
`CodePointStream` reader for lexers and parsers.

## Usage

```ts
import {
  codePointAt,
  CodePointStream,
  getCodePointLength,
  toCodePoint,
} from "@positron/unicode-code-point";

const ascii = toCodePoint(0x0041); // 'A'
getCodePointLength(ascii); // 1

const emoji = codePointAt("a😀b", 1); // 0x1F600
if (emoji !== null) {
  getCodePointLength(emoji); // 2
}

const stream = new CodePointStream("a😀b");
stream.consume(); // 0x0061 ('a')
stream.consume(); // 0x1F600 ('😀')
stream.consume(); // 0x0062 ('b')
stream.consume(); // null
```
