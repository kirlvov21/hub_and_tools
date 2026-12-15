import React from 'react';
import {Provider} from 'react-redux';

import {store} from '@app/store';

import {ProviderHOC} from '@shared/lib/compose';

export const withStore: ProviderHOC = Component => {
  const WithStoreProvider: React.FC = () => (
    <Provider store={store}>
      <Component />
    </Provider>
  );

  return WithStoreProvider;
};
