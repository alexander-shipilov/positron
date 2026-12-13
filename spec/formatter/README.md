# `@positron/spec-formatter`

Formatters for converting `@positron/spec-model` entities into declaration
signatures, local reference names, and qualified paths.

## Formatters

- **`Formatter`:** Renders full declaration signatures with kind prefixes
  (`package`, `namespace`, `interface`, `type`, `function`, `constant`,
  `variable`, `param`, `type param`, `:`, `: new`), generic type parameters,
  and quantifier markers (`?`, `...`).
- **`RefFormatter`:** Renders short local reference names with trailing `()`
  for callable entities (`create()`, `new()`, `opt()`).
- **`QualifiedRefFormatter`:** Renders full TSDoc-style hierarchy paths
  (`@pkg#Namespace.Interface.method()`) with `new ` prefix for construct
  signatures.

## Usage

```ts
import type { Identifier } from "@positron/utils";
import type {
  Interface,
  Method,
  Namespace,
  New,
  Package,
  PackageKey,
  Param,
  TypeParam,
} from "@positron/spec-model";
import { CATEGORY_KIND, ENTITY_KIND, QUANTIFY } from "@positron/spec-model";
import {
  Formatter,
  QualifiedRefFormatter,
  RefFormatter,
} from "@positron/spec-formatter";

const pkg: Package = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "@positron/spec" as PackageKey,
  kind: ENTITY_KIND.Package,
  parent: null,
  quantify: QUANTIFY.QuantifyOne,
};

const ns: Namespace = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "Core" as Identifier,
  kind: ENTITY_KIND.Namespace,
  parent: pkg,
  quantify: QUANTIFY.QuantifyOne,
};

const typeParamT: TypeParam = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "T" as Identifier,
  kind: ENTITY_KIND.TypeParam,
  parent: null,
  quantify: QUANTIFY.QuantifyOne,
};

const iface: Interface = {
  category: { kind: CATEGORY_KIND.Typed, typeParams: [typeParamT] },
  key: "Store" as Identifier,
  kind: ENTITY_KIND.Interface,
  parent: ns,
  quantify: QUANTIFY.QuantifyOne,
};

const ctor: New = {
  category: { kind: CATEGORY_KIND.Callable, params: [], typeParams: [] },
  key: null,
  kind: ENTITY_KIND.New,
  parent: iface,
  quantify: QUANTIFY.QuantifyOne,
};

const keyParam: Param = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "key" as Identifier,
  kind: ENTITY_KIND.Param,
  parent: null,
  quantify: QUANTIFY.QuantifyZeroOne,
};

const getMethod: Method = {
  category: {
    kind: CATEGORY_KIND.Callable,
    params: [keyParam],
    typeParams: [],
  },
  key: "get" as Identifier,
  kind: ENTITY_KIND.Method,
  parent: iface,
  quantify: QUANTIFY.QuantifyZeroOne,
};

const declaration = new Formatter();
const ref = new RefFormatter();
const qualified = new QualifiedRefFormatter();

// 1. Declaration signatures (`Formatter`)
declaration.format(pkg); // "package @positron/spec"
declaration.format(ns); // "namespace Core"
declaration.format(iface); // "interface Store<T>"
declaration.format(ctor); // ": new ()"
declaration.format(getMethod); // ": get?(key?)"

// 2. Local references (`RefFormatter`)
ref.format(pkg); // "@positron/spec"
ref.format(ns); // "Core"
ref.format(iface); // "Store"
ref.format(ctor); // "new()"
ref.format(getMethod); // "get()"

// 3. Qualified references (`QualifiedRefFormatter`)
qualified.format(pkg); // "@positron/spec"
qualified.format(ns); // "@positron/spec#Core"
qualified.format(iface); // "@positron/spec#Core.Store"
qualified.format(ctor); // "new @positron/spec#Core.Store()"
qualified.format(getMethod); // "@positron/spec#Core.Store.get()"
```
