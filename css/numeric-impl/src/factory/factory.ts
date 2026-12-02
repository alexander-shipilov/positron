import type { Classes } from "../classes/classes";

import type { FactoryImpl } from "./factory-impl";

/**
 * @public
 */
export type Factory = (impl: FactoryImpl) => Classes;
