import type { NumericPartClass } from "../part/numeric-part-class";

import type { Serializer } from "./serializer";
import type { SerializerImpl } from "./serializer-impl";

/**
 * @public
 */
export type SerializerClass = NumericPartClass<Serializer, SerializerImpl>;
