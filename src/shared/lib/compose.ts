import React from 'react';

export type ProviderHOC = (
  Component: React.ComponentType,
) => React.ComponentType;

export const compose =
  (...hocs: ProviderHOC[]) =>
  (Component: React.ComponentType) =>
    hocs.reduceRight((Acc, hoc) => hoc(Acc), Component);
