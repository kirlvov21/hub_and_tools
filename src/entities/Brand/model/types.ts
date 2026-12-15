import {ImageSourcePropType} from 'react-native';

export type BrandId = 'oneWin' | 'mostbet' | 'winline';

export type Brand = {
  id: BrandId;
  name: string;
  url: string;
  accentColor: string;
  backgroundColor: string;
  logo: ImageSourcePropType;
  logoWidth: number;
  logoHeight: number;
};
