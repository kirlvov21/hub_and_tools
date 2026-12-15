import React, {useEffect} from 'react';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {COLORS} from '@shared/constants/colors';

import {useStyles} from './styles';

interface ProgressBarProps {
  progress: number;
  visible?: boolean;
  color?: string;
  trackColor?: string;
  height?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  visible = true,
  color = COLORS.icons.primary,
  trackColor = COLORS.strokes.default,
  height = 3,
}) => {
  const styles = useStyles();
  const animatedProgress = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const clamped = Math.min(Math.max(progress, 0), 1);

    if (clamped === 0) {
      cancelAnimation(animatedProgress);
      animatedProgress.set(0);
      return;
    }

    animatedProgress.set(
      withTiming(clamped, {
        duration: 200,
        easing: Easing.out(Easing.cubic),
      }),
    );
  }, [animatedProgress, progress]);

  useEffect(() => {
    cancelAnimation(opacity);

    if (visible) {
      opacity.set(withTiming(1, {duration: 100}));
      return;
    }

    opacity.set(
      withTiming(0, {
        duration: 280,
        easing: Easing.out(Easing.quad),
      }),
    );
  }, [opacity, visible]);

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{scaleX: Math.max(animatedProgress.get(), 0.02)}],
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.track(trackColor, height), containerStyle]}>
      <Animated.View style={[styles.fill(color), fillStyle]} />
    </Animated.View>
  );
};
