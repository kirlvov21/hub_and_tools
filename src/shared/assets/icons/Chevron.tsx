import React from 'react';
import Svg, {Path, SvgProps} from 'react-native-svg';

import {COLORS} from '@shared/constants/colors';

export const Chevron: React.FC<SvgProps> = ({
  color = COLORS.icons.primary,
  ...props
}) => (
  <Svg fill="none" viewBox="0 0 24 24" {...props}>
    <Path
      d="M9 18L15 12L9 6"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
