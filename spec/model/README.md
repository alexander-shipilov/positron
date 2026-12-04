# `@positron/spec-model`

Structural AST model types and quantifier constants for describing TypeScript
packages, interfaces, functions, variables, signatures, and parameters in
specifications.

## Usage

```ts
import type { Identifier } from "@positron/identifier";
import type { Func, Package, PackageKey } from "@positron/spec-model";
import { CATEGORY_KIND, ENTITY_KIND, QUANTIFY } from "@positron/spec-model";

const pkg: Package = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "@positron/example" as PackageKey,
  kind: ENTITY_KIND.Package,
  parent: null,
  quantify: QUANTIFY.One,
};

const fn: Func = {
  category: {
    kind: CATEGORY_KIND.Callable,
    params: [],
    typeParams: [],
  },
  key: "init" as Identifier,
  kind: ENTITY_KIND.Function,
  parent: pkg,
  quantify: QUANTIFY.One,
};
```
