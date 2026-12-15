import {TypedUseSelectorHook, useDispatch, useSelector} from 'react-redux';

export interface StoreRegistry {
  readonly _tag?: 'StoreRegistry';
}

export type AppState = StoreRegistry extends {state: infer S} ? S : unknown;
export type AppDispatch = StoreRegistry extends {dispatch: infer D} ? D : never;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;
