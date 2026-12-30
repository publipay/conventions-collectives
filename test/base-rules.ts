// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import type { Rule } from "publicodes";
import { COMPILED_LAYERS, RULE_LAYERS } from "paie-francaise";

const layers = await Promise.all(RULE_LAYERS.map((name) => COMPILED_LAYERS[name].at(-1)!.loadRules()));

/** The legal rules the agreements extend: paie-francaise's layers, the latest version of each, merged. */
export default Object.assign({}, ...layers) as Record<string, Rule>;
