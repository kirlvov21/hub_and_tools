import {ReactElement} from 'react';

export type ActiveModal = {
  component: ReactElement | null;
  key: string;
};

export type ModalState = {
  list: ActiveModal[];
  opened: ActiveModal;
};
