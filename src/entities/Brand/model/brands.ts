import {ImageSourcePropType} from 'react-native';

import {COLORS} from '@shared/constants/colors';

import {Brand} from './types';

const logoOneWin =
  require('../../../shared/assets/icons/LogoOneWin.png') as ImageSourcePropType;
const logoMostbet =
  require('../../../shared/assets/icons/LogoMostbet.png') as ImageSourcePropType;
const logoWinline =
  require('../../../shared/assets/icons/LogoWinline.png') as ImageSourcePropType;

export const BRANDS: Brand[] = [
  {
    id: 'oneWin',
    name: '1WIN',
    url: 'https://1win.com/ru',
    accentColor: COLORS.brands.oneWin.accent,
    backgroundColor: COLORS.brands.oneWin.background,
    logo: logoOneWin,
    logoWidth: 94,
    logoHeight: 48,
  },
  {
    id: 'mostbet',
    name: 'MOSTBET',
    url: 'https://guidebook.mostbet.com/ru/login-ru/',
    accentColor: COLORS.brands.mostbet.accent,
    backgroundColor: COLORS.brands.mostbet.background,
    logo: logoMostbet,
    logoWidth: 147,
    logoHeight: 24,
  },
  {
    id: 'winline',
    name: 'WINLINE',
    url: 'https://winline.ru/',
    accentColor: COLORS.brands.winline.accent,
    backgroundColor: COLORS.brands.winline.background,
    logo: logoWinline,
    logoWidth: 152,
    logoHeight: 36,
  },
];
