import React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import {Edge, SafeAreaView} from 'react-native-safe-area-context';

import {LinearGradient} from 'expo-linear-gradient';

import {COLORS} from '@shared/constants/colors';

import {useStyles} from './styles';

const SCREEN_GRADIENT_START = {x: 0.5, y: 0};
const SCREEN_GRADIENT_END = {x: 0.5, y: 1};
const SCREEN_GRADIENT_LOCATIONS = [0, 0.38, 1] as const;

interface ScreenContainerProps {
  children: React.ReactNode;
  edges?: Edge[];
  contentStyle?: StyleProp<ViewStyle>;
  backgroundColor?: string;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  edges = ['top', 'left', 'right'],
  contentStyle,
  backgroundColor,
}) => {
  const styles = useStyles();
  const content = (
    <SafeAreaView edges={edges} style={styles.safeArea}>
      <View style={[styles.content, contentStyle]}>{children}</View>
    </SafeAreaView>
  );

  if (backgroundColor) {
    return <View style={styles.solid(backgroundColor)}>{content}</View>;
  }

  return (
    <LinearGradient
      colors={[
        COLORS.gradients.screen.start,
        COLORS.gradients.screen.mid,
        COLORS.gradients.screen.end,
      ]}
      end={SCREEN_GRADIENT_END}
      locations={SCREEN_GRADIENT_LOCATIONS}
      start={SCREEN_GRADIENT_START}
      style={styles.fill}>
      {content}
    </LinearGradient>
  );
};
