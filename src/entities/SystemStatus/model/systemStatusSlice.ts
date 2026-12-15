import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';

import {SystemStatusState} from './types';

const delay = (ms: number) =>
  new Promise<void>(resolve => {
    setTimeout(resolve, ms);
  });

type SystemStatusPayload = {
  apiStatus: 'ok';
  appPerformance: number;
};

export const fetchSystemStatus = createAsyncThunk(
  'systemStatus/fetchSystemStatus',
  async (): Promise<SystemStatusPayload> => {
    await delay(900);
    await delay(500);

    return {
      apiStatus: 'ok',
      appPerformance: 99.4,
    };
  },
);

const initialState: SystemStatusState = {
  apiStatus: 'idle',
  appPerformance: null,
  isLoading: false,
};

const systemStatusSlice = createSlice({
  name: 'systemStatus',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchSystemStatus.pending, state => {
        state.isLoading = true;
        state.apiStatus = 'loading';
        state.appPerformance = null;
      })
      .addCase(fetchSystemStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        state.apiStatus = action.payload.apiStatus;
        state.appPerformance = action.payload.appPerformance;
      })
      .addCase(fetchSystemStatus.rejected, state => {
        state.isLoading = false;
        state.apiStatus = 'error';
        state.appPerformance = null;
      });
  },
});

export const systemStatusReducer = systemStatusSlice.reducer;

export const selectApiStatus = (state: {systemStatus: SystemStatusState}) =>
  state.systemStatus.apiStatus;
export const selectAppPerformance = (state: {
  systemStatus: SystemStatusState;
}) => state.systemStatus.appPerformance;
export const selectSystemStatusLoading = (state: {
  systemStatus: SystemStatusState;
}) => state.systemStatus.isLoading;
