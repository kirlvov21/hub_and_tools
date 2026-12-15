export type ApiStatus = 'idle' | 'loading' | 'ok' | 'error';

export type SystemStatusState = {
  apiStatus: ApiStatus;
  appPerformance: number | null;
  isLoading: boolean;
};
