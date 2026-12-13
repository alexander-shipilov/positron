import type {
  Callable,
  Interface,
  MemberQuantify,
  Method,
  Package,
  PackageKey,
  Param,
  ParamQuantify,
  Property,
  Reference,
  Typed,
  TypeParam,
  TypeParamQuantify,
} from "@positron/spec-model";
import type { Identifier } from "@positron/utils";
import { CATEGORY_KIND, ENTITY_KIND, QUANTIFY } from "@positron/spec-model";

export const REFERENCE: Reference = Object.freeze({
  kind: CATEGORY_KIND.Reference,
});

export const PACKAGE: Package = Object.freeze({
  category: REFERENCE,
  key: "@positron/spec" as PackageKey,
  kind: ENTITY_KIND.Package,
  parent: null,
  quantify: QUANTIFY.One,
});

export const INTERFACE: Interface = Object.freeze({
  category: { kind: CATEGORY_KIND.Typed, typeParams: [] },
  key: "MyInterface" as Identifier,
  kind: ENTITY_KIND.Interface,
  parent: PACKAGE,
  quantify: QUANTIFY.One,
});

export function createCallable(
  params: readonly Param[] = [],
  typeParams: readonly TypeParam[] = [],
): Callable {
  return {
    kind: CATEGORY_KIND.Callable,
    params,
    typeParams,
  };
}

export function createMethod(
  key: PropertyKey,
  quantify: MemberQuantify = QUANTIFY.One,
  typeParams: readonly TypeParam[] = [createTypeParam("T")],
): Method {
  return {
    category: createCallable(
      [
        createParam("a"),
        createParam("b", QUANTIFY.ZeroOne),
        createParam("c", QUANTIFY.ZeroMore),
      ],
      typeParams,
    ),
    key,
    kind: ENTITY_KIND.Method,
    parent: INTERFACE,
    quantify,
  };
}

export function createParam(
  name: string,
  quantify: ParamQuantify = QUANTIFY.One,
): Param {
  return {
    category: REFERENCE,
    key: name as Identifier,
    kind: ENTITY_KIND.Param,
    parent: null,
    quantify,
  };
}

export function createProp(
  key: PropertyKey,
  quantify: MemberQuantify = QUANTIFY.One,
): Property {
  return {
    category: REFERENCE,
    key,
    kind: ENTITY_KIND.Property,
    parent: INTERFACE,
    quantify,
  };
}

export function createTyped(typeParams: readonly TypeParam[] = []): Typed {
  return {
    kind: CATEGORY_KIND.Typed,
    typeParams,
  };
}

export function createTypeParam(
  name: string,
  quantify: TypeParamQuantify = QUANTIFY.One,
): TypeParam {
  return {
    category: REFERENCE,
    key: name as Identifier,
    kind: ENTITY_KIND.TypeParam,
    parent: null,
    quantify,
  };
}
