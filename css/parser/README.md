# `@positron/css-parser`

CSS Syntax Module Level 3 input stream preprocessing, character classification,
token factories, and lookahead tokenizer stream.

## Usage

```ts
import {
  CodePointStream,
  GenericTokenFactory,
  InputStream,
  TokenStream,
} from "@positron/css-parser";

const input = new InputStream(new CodePointStream("body { margin: 0px; }"));
const tokens = new TokenStream(input, {
  factory: new GenericTokenFactory(),
});

for (const [token] of tokens) {
  console.log(token.kind);
}
```
