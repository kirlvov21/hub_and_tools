import React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

import {COLORS} from '@shared/constants/colors';

export const Check: React.FC<SvgProps> = ({
  color = COLORS.icons.primary,
  ...props
}) => (
  <Svg fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      d="M5 12.5L10 17.5L19 7"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
