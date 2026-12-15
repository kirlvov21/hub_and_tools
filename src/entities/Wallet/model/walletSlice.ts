import {PayloadAction, createSlice} from '@reduxjs/toolkit';

import {WalletState} from './types';

const MAX_CHART_POINTS = 24;

const initialState: WalletState = {
  balance: 1240.5,
  trendPercent: 4.2,
  chartPoints: [
    980, 1015, 1005, 1040, 1088, 1072, 1125, 1160, 1148, 1195, 1210, 1240.5,
  ],
};

const roundMoney = (value: number) => Math.round(value * 100) / 100;

const appendChartPoint = (state: WalletState, value: number) => {
  state.chartPoints.push(value);

  if (state.chartPoints.length > MAX_CHART_POINTS) {
    state.chartPoints = state.chartPoints.slice(-MAX_CHART_POINTS);
  }
};

const updateTrendFromChart = (state: WalletState) => {
  const {chartPoints} = state;

  if (chartPoints.length < 2) {
    return;
  }

  const previous = chartPoints[chartPoints.length - 2];
  const current = chartPoints[chartPoints.length - 1];

  if (previous === 0) {
    state.trendPercent = 0;
    return;
  }

  state.trendPercent = roundMoney(
    ((current - previous) / Math.abs(previous)) * 100,
  );
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    topUpBalance: (state, action: PayloadAction<number>) => {
      state.balance = roundMoney(state.balance + action.payload);
      appendChartPoint(state, state.balance);
      updateTrendFromChart(state);
    },
    sendBalance: (state, action: PayloadAction<number>) => {
      state.balance = roundMoney(Math.max(0, state.balance - action.payload));
      appendChartPoint(state, state.balance);
      updateTrendFromChart(state);
    },
  },
});

export const {topUpBalance, sendBalance} = walletSlice.actions;
export const walletReducer = walletSlice.reducer;

export const selectWalletBalance = (state: {wallet: WalletState}) =>
  state.wallet.balance;
export const selectWalletTrendPercent = (state: {wallet: WalletState}) =>
  state.wallet.trendPercent;
export const selectWalletChartPoints = (state: {wallet: WalletState}) =>
  state.wallet.chartPoints;
