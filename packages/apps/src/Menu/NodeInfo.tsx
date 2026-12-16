// Copyright 2017-2026 @polkadot/apps authors & contributors
// SPDX-License-Identifier: Apache-2.0

import type { BareProps as Props } from '@polkadot/react-components/types';

import React from 'react';

import { styled } from '@polkadot/react-components';
import { useApi } from '@polkadot/react-hooks';

function NodeInfo ({ className = '' }: Props): React.ReactElement<Props> {
  const { api } = useApi();

  return (
    <StyledDiv className={`${className} media--1400 highlight--color-contrast ui--NodeInfo`}>
      <a
        href='https://github.com/availproject/avail'
        rel='noreferrer'
        target='_blank'
      >availproject/avail</a>
      <a
        href='https://github.com/availproject/avail-apps'
        rel='noreferrer'
        target='_blank'
      >availproject/avail-apps</a>
      <div>{api.libraryInfo.replace('@polkadot/api', 'Polkadot.js API')}</div>
    </StyledDiv>
  );
}

const StyledDiv = styled.div`
  background: transparent;
  font-size: var(--font-size-tiny);
  line-height: 1.2;
  padding: 0 0 0 1rem;
  text-align: right;

  #root & a {
    color: inherit;
    display: block;

    &:hover,
    &:focus-visible {
      text-decoration: underline;
    }
  }
`;

export default React.memo(NodeInfo);
