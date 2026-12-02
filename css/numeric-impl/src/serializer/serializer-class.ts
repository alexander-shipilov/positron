import type { NumericPartClass } from "../part/numeric-part-class";

import type { Serializer } from "./serializer";
import type { SerializerImpl } from "./serializer-impl";

/**
 * The {@link SerializerClass} type represents a constructor for a
 * {@link Serializer} segment bound to {@link SerializerImpl}.
 *
 * @public
 */
export type SerializerClass = NumericPartClass<Serializer, SerializerImpl>;
