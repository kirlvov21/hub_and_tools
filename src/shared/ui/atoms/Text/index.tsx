import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  TextStyle,
} from 'react-native';

import {COLORS} from '@shared/constants/colors';

import {useStyles} from './styles';

interface TextProps extends RNTextProps {
  fontSize?: number;
  lineHeight?: number;
  fontWeight?: TextStyle['fontWeight'];
  color?: string;
}

export const Text: React.FC<TextProps> = ({
  children,
  fontSize = 15,
  lineHeight,
  fontWeight = '400',
  color = COLORS.text.primary,
  style,
  ...rest
}) => {
  const styles = useStyles();

  return (
    <RNText
      style={[
        styles.text({
          color,
          fontSize,
          lineHeight,
          fontWeight,
        }),
        style,
      ]}
      {...rest}>
      {children}
    </RNText>
  );
};
