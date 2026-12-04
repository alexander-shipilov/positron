# `@positron/spec-formatter`

Formatters for converting `@positron/spec-model` entities into declaration
signatures, local reference names, and qualified paths.

## Usage

```ts
import {
  Formatter,
  QualifiedRefFormatter,
  RefFormatter,
} from "@positron/spec-formatter";

const declaration = new Formatter();
const ref = new RefFormatter();
const qualified = new QualifiedRefFormatter();

// Declaration signatures (`Formatter`):
// package @positron/spec
// interface Dictionary<TKey, TValue?>
// function <T, K?>create()
// : new <T>(cfg?)
// : <T>opt?(a, b?, ...c)

// Local references (`RefFormatter`):
// @positron/spec
// Dictionary
// create()
// new()
// opt()

// Qualified references (`QualifiedRefFormatter`):
// @positron/spec
// @positron/spec#Dictionary
// @positron/spec#create()
// new @positron/spec#Dictionary()
// @positron/spec#Dictionary.opt()
```
