// Copyright 2017-2026 @polkadot/apps-config authors & contributors
// SPDX-License-Identifier: Apache-2.0

import avail from './chain/avail.js';
import infinity from './chain/infinity.js';
import { applyDerives } from './derives.js';
import { typesBundle as typesOnlyBundle } from './typesBundle.js';

export * from './constants.js';
export * from './params/index.js';

export const typesBundle = /*#__PURE__*/ applyDerives({
  ...typesOnlyBundle,
  chain: {
    ...typesOnlyBundle.chain,
    'Avail DA Mainnet': avail,
    'Avail Infinity Turing': infinity,
    'Avail Turing Network': avail
  }
});
