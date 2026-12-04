import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { QuantifyZeroMore } from "../../quantify/quantify-zero-more";
import type { Child } from "../child/child";
import type { GenericEntity } from "../generic-entity";
import type { MemberParent } from "../member/member-parent";

import type { IndexerKind } from "./indexer-kind";

/**
 * The {@link Indexer} interface represents an index signature
 * `[key: KeyType]: ValueType`.
 *
 * @typeParam TKey - The {@link IdentityKey} parameter name of the index
 * signature.
 *
 * @typeParam TCategory - The {@link Reference} category descriptor.
 *
 * @public
 */
export interface Indexer<
  TKey extends IdentityKey = IdentityKey,
  TCategory extends Reference = Reference,
>
  extends
    Child<MemberParent, QuantifyZeroMore>,
    GenericEntity<IndexerKind, TKey, TCategory> {}
