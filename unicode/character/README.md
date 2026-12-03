# `@positron/unicode-character`

Unicode `Character` interface and `AbstractCharacter` base class backed by
`@positron/unicode-code-point`.

## Usage

```ts
import { toCodePoint } from "@positron/unicode-code-point";
import { AbstractCharacter } from "@positron/unicode-character";

class CustomCharacter extends AbstractCharacter {}

const ascii = new CustomCharacter(toCodePoint(0x0041)); // 'A'
ascii.value; // 0x0041
ascii.length; // 1
ascii.toString(); // "A"

const emoji = new CustomCharacter(toCodePoint(0x1f600)); // '😀'
emoji.value; // 0x1f600
emoji.length; // 2
emoji.toString(); // "😀"
```
