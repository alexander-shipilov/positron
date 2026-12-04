import type { Reference } from "../../categories/reference/reference";
import type { IdentityKey } from "../../key/identity-key";
import type { QuantifyZeroMore } from "../../quantify/quantify-zero-more";
import type { GenericEntity } from "../generic-entity";
import type { Interface } from "../interface/interface";
import type { Member } from "../member/member";

import type { IndexerKind } from "./indexer-kind";

/**
 * @public
 */
export interface Indexer<TKey extends IdentityKey = IdentityKey>
  extends
    GenericEntity<IndexerKind, TKey, Reference>,
    Member<Interface, QuantifyZeroMore> {}
