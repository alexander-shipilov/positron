import type { CallKind } from "./call/call-kind";
import type { ConstantKind } from "./constant/constant-kind";
import type { FuncKind } from "./func/func-kind";
import type { IndexerKind } from "./indexer/indexer-kind";
import type { InterfaceKind } from "./interface/interface-kind";
import type { MethodKind } from "./method/method-kind";
import type { NamespaceKind } from "./namespace/namespace-kind";
import type { NewKind } from "./new/new-kind";
import type { PackageKind } from "./package/package-kind";
import type { ParamKind } from "./param/param-kind";
import type { PropertyKind } from "./property/property-kind";
import type { TypeParamKind } from "./type-param/type-param-kind";
import type { TypeKind } from "./type/type-kind";
import type { VariableKind } from "./variable/variable-kind";

/**
 * The {@link EntityKind} type represents the union of all entity kind
 * discriminator literals.
 *
 * @public
 */
export type EntityKind =
  | CallKind
  | ConstantKind
  | FuncKind
  | IndexerKind
  | InterfaceKind
  | MethodKind
  | NamespaceKind
  | NewKind
  | PackageKind
  | ParamKind
  | PropertyKind
  | TypeKind
  | TypeParamKind
  | VariableKind;

/**
 * The {@link ENTITY_KIND} constant defines a frozen lookup object mapping
 * capitalized entity names to their {@link EntityKind} string literals.
 *
 * @public
 */
export const ENTITY_KIND = Object.freeze({
  Call: "call",
  Constant: "constant",
  Function: "function",
  Indexer: "indexer",
  Interface: "interface",
  Method: "method",
  Namespace: "namespace",
  New: "new",
  Package: "package",
  Param: "param",
  Property: "property",
  Type: "type",
  TypeParam: "typeParam",
  Variable: "variable",
} as const satisfies { [Key in EntityKind as Capitalize<Key>]: Key });
