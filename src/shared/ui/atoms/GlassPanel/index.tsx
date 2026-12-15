import React from 'react';
import {StyleProp, ViewStyle} from 'react-native';

import {BlurView} from 'expo-blur';
import {LinearGradient} from 'expo-linear-gradient';

import {COLORS} from '@shared/constants/colors';

import {useStyles} from './styles';

const SHEEN_VERTICAL_START = {x: 0.5, y: 0};
const SHEEN_VERTICAL_END = {x: 0.5, y: 1};
const SHEEN_HORIZONTAL_START = {x: 0, y: 0.5};
const SHEEN_HORIZONTAL_END = {x: 1, y: 0.5};

interface GlassPanelProps {
  children: React.ReactNode;
  intensity?: number;
  style?: StyleProp<ViewStyle>;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  intensity = 28,
  style,
}) => {
  const styles = useStyles();

  return (
    <BlurView
      intensity={intensity}
      style={[styles.root(COLORS.glass.border, COLORS.glass.surface), style]}
      tint="dark">
      <LinearGradient
        colors={[COLORS.glass.highlight, COLORS.common.transparent]}
        end={SHEEN_VERTICAL_END}
        locations={[0, 0.4]}
        pointerEvents="none"
        start={SHEEN_VERTICAL_START}
        style={styles.sheen}
      />
      <LinearGradient
        colors={[COLORS.glass.sheen, COLORS.common.transparent]}
        end={SHEEN_HORIZONTAL_END}
        locations={[0, 0.7]}
        pointerEvents="none"
        start={SHEEN_HORIZONTAL_START}
        style={styles.sheen}
      />
      {children}
    </BlurView>
  );
};
