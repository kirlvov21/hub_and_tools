import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';

import {IconName, iconsList} from '@shared/config/IconList';

interface IconProps {
  name: IconName;
  style?: StyleProp<ViewStyle>;
  width?: number | string;
  height?: number | string;
  color?: string;
  rotation?: number;
}

export const Icon: React.FC<IconProps> = ({
  name,
  style,
  width,
  height,
  color,
  rotation,
}) => {
  const IconComponent = iconsList[name];

  return (
    <IconComponent
      style={[
        style,
        rotation != null ? {transform: [{rotate: `${rotation}deg`}]} : null,
      ]}
      width={width || 24}
      height={height || 24}
      color={color}
    />
  );
};
