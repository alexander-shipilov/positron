import type { LinkEndpoint, Polymorphic } from "dist";

import type { Nullish } from "@positron/utils";

import type { CallableKind } from "../../../model/src/categories/callable/callable-kind";
import type { CategoryKind } from "../../../model/src/categories/category-kind";
import type { CallableParams } from "../../../model/src/entities/callable/callable-params";
import type { Key } from "../../../model/src/key/key";

type EntityKey = LinkEndpoint<Key>;

export interface Entity<
  TCategory extends CategoryKind = CategoryKind,
  TParent extends Nullish<Entity> = null,
  TKey extends EntityKey = EntityKey,
> {
  category: TCategory;
  key: TKey;
  parent: TParent;
}

export interface EntityCallable<
  TParent extends Entity,
  TKey extends EntityKey,
  TParams extends Polymorphic<CallableParams>,
> extends Entity<CallableKind, TParent, TKey> {
  params: TParams;
}
