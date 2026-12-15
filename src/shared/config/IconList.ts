import {Check} from '../assets/icons/Check';
import {Chevron} from '../assets/icons/Chevron';

export const iconsList = {
  chevron: Chevron,
  check: Check,
};

export type IconName = keyof typeof iconsList;
