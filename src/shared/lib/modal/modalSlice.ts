import {PayloadAction, createSlice} from '@reduxjs/toolkit';

import {ModalKey} from '@shared/config/modalEnum';

import {ActiveModal, ModalState} from './types';

const defaultModal: ActiveModal = {
  component: null,
  key: ModalKey.DefaultModal,
};

const initialState: ModalState = {
  list: [],
  opened: defaultModal,
};

const resolveOpened = (list: ActiveModal[]): ActiveModal =>
  list.length > 0 ? list[0] : defaultModal;

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<ActiveModal>) => {
      state.list = [action.payload, ...state.list];
      state.opened = resolveOpened(state.list);
    },
    closeModal: (state, action: PayloadAction<string | undefined>) => {
      const key = action.payload;

      if (key) {
        state.list = state.list.filter(item => item.key !== key);
      } else {
        state.list = state.list.slice(1);
      }

      state.opened = resolveOpened(state.list);
    },
    closeAllModals: state => {
      state.list = [];
      state.opened = defaultModal;
    },
  },
});

export const {openModal, closeModal, closeAllModals} = modalSlice.actions;
export const modalReducer = modalSlice.reducer;

export const selectOpenedModal = (state: {modal: ModalState}) =>
  state.modal.opened;
