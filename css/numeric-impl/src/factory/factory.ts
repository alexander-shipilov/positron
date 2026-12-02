import type { Classes } from "../classes/classes";

import type { FactoryImpl } from "./factory-impl";

/**
 * The {@link Factory} type represents a factory function that creates
 * {@link Classes} bound to a {@link FactoryImpl} instance.
 *
 * @public
 */
export type Factory = (impl: FactoryImpl) => Classes;
