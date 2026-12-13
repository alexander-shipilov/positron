# `@positron/spec-model`

Structural AST model types and quantifier constants for describing TypeScript
packages, namespaces, interfaces, functions, constants, variables, signatures,
and parameters in specifications.

## Core Concepts

- **Entities (`EntityKind` / `ENTITY_KIND`):** Discriminated nodes representing
  declarations (`Package`, `Namespace`, `Interface`, `Type`, `Func`,
  `Constant`, `Variable`), interface members (`Property`, `Method`, `Indexer`,
  `Call`, `New`), and signature parameters (`Param`, `TypeParam`).
- **Categories (`CategoryKind` / `CATEGORY_KIND`):** Structural descriptors
  attached to entities — `Reference` (plain value/type reference), `Typed`
  (generic type parameters), and `Callable` / `CallableOverloads` (value and
  type parameters).
- **Quantifiers (`Quantify` / `QUANTIFY`):** Cardinality and mutability
  markers — `"1"` (required / read-only), `"0..1"` (optional / mutable), and
  `"0..*"` (variadic rest / index signature).

## Usage

```ts
import type { Identifier } from "@positron/utils";
import type {
  Constant,
  Func,
  Interface,
  Method,
  Namespace,
  Package,
  PackageKey,
  Param,
  TypeParam,
} from "@positron/spec-model";
import { CATEGORY_KIND, ENTITY_KIND, QUANTIFY } from "@positron/spec-model";

// 1. Root package and nested namespace
const pkg: Package = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "@positron/example" as PackageKey,
  kind: ENTITY_KIND.Package,
  parent: null,
  quantify: QUANTIFY.QuantifyOne,
};

const ns: Namespace = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "Http" as Identifier,
  kind: ENTITY_KIND.Namespace,
  parent: pkg,
  quantify: QUANTIFY.QuantifyOne,
};

// 2. Global constant inside the package
const version: Constant = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "VERSION" as Identifier,
  kind: ENTITY_KIND.Constant,
  parent: pkg,
  quantify: QUANTIFY.QuantifyOne,
};

// 3. Generic interface with an optional method inside the namespace
const typeParamT: TypeParam = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "T" as Identifier,
  kind: ENTITY_KIND.TypeParam,
  parent: null,
  quantify: QUANTIFY.QuantifyOne,
};

const client: Interface = {
  category: { kind: CATEGORY_KIND.Typed, typeParams: [typeParamT] },
  key: "Client" as Identifier,
  kind: ENTITY_KIND.Interface,
  parent: ns,
  quantify: QUANTIFY.QuantifyOne,
};

const urlParam: Param = {
  category: { kind: CATEGORY_KIND.Reference },
  key: "url" as Identifier,
  kind: ENTITY_KIND.Param,
  parent: null,
  quantify: QUANTIFY.QuantifyOne,
};

const fetchMethod: Method = {
  category: {
    kind: CATEGORY_KIND.Callable,
    params: [urlParam],
    typeParams: [],
  },
  key: "fetch" as Identifier,
  kind: ENTITY_KIND.Method,
  parent: client,
  quantify: QUANTIFY.QuantifyZeroOne,
};

// 4. Package-level function
const init: Func = {
  category: {
    kind: CATEGORY_KIND.Callable,
    params: [],
    typeParams: [],
  },
  key: "init" as Identifier,
  kind: ENTITY_KIND.Function,
  parent: pkg,
  quantify: QUANTIFY.QuantifyOne,
};
```
