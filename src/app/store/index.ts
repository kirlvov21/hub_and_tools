import {configureStore} from '@reduxjs/toolkit';

import {systemStatusReducer} from '@entities/SystemStatus';
import {taskReducer} from '@entities/Task';
import {walletReducer} from '@entities/Wallet';

import {modalReducer} from '@shared/lib/modal';

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    systemStatus: systemStatusReducer,
    task: taskReducer,
    wallet: walletReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['modal/openModal'],
        ignoredPaths: ['modal.list', 'modal.opened'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type StoreDispatch = typeof store.dispatch;

declare module '@shared/lib/redux' {
  interface StoreRegistry {
    state: RootState;
    dispatch: StoreDispatch;
  }
}
