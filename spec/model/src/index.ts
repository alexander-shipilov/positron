/**
 * The `@positron/spec-model` package provides structural AST types and
 * quantifier constants for modeling TypeScript API specifications.
 *
 * @packageDocumentation
 */

export type * from "./categories/callable/callable";
export type * from "./categories/callable/callable-kind";
export type * from "./categories/callable/callable-overloads";
export type * from "./categories/callable/overloads";
export type * from "./categories/generic-category";
export type * from "./categories/reference/reference";
export type * from "./categories/reference/reference-kind";
export type * from "./categories/typed/typed";
export type * from "./categories/typed/typed-kind";
export type * from "./category";
export type * from "./entities/call/call";
export type * from "./entities/call/call-kind";
export type * from "./entities/child/child";
export type * from "./entities/constant/constant";
export type * from "./entities/constant/constant-kind";
export type * from "./entities/entity-parent";
export type * from "./entities/func/func";
export type * from "./entities/func/func-kind";
export type * from "./entities/generic-entity";
export type * from "./entities/global/global-parent";
export type * from "./entities/global/global-quantify";
export type * from "./entities/indexer/indexer";
export type * from "./entities/indexer/indexer-kind";
export type * from "./entities/interface/interface";
export type * from "./entities/interface/interface-kind";
export type * from "./entities/member/member-parent";
export type * from "./entities/member/member-quantify";
export type * from "./entities/method/method";
export type * from "./entities/method/method-kind";
export type * from "./entities/namespace/namespace";
export type * from "./entities/namespace/namespace-kind";
export type * from "./entities/new/new";
export type * from "./entities/new/new-kind";
export type * from "./entities/package/package";
export type * from "./entities/package/package-key";
export type * from "./entities/package/package-kind";
export type * from "./entities/param/param";
export type * from "./entities/param/param-kind";
export type * from "./entities/param/param-owner";
export type * from "./entities/param/param-quantify";
export type * from "./entities/property/property";
export type * from "./entities/property/property-kind";
export type * from "./entities/type-param/type-param";
export type * from "./entities/type-param/type-param-kind";
export type * from "./entities/type-param/type-param-owner";
export type * from "./entities/type-param/type-param-quantify";
export type * from "./entities/type/type";
export type * from "./entities/type/type-kind";
export type * from "./entities/variable/variable";
export type * from "./entities/variable/variable-kind";
export type * from "./entity";
export type * from "./key/identity-key";
export type * from "./key/key";
export type * from "./quantify/quantify-one";
export type * from "./quantify/quantify-zero";
export type * from "./quantify/quantify-zero-more";
export type * from "./quantify/quantify-zero-one";

export * from "./categories/category-kind";
export * from "./entities/entity-kind";
export * from "./quantify/quantify";
