import React, {useEffect, useState} from 'react';
import {
  Easing,
  cancelAnimation,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';

import {Text} from '@shared/ui/atoms/Text';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  formatValue?: (value: number) => string;
  fontSize?: number;
  fontWeight?: '400' | '500' | '600' | '700' | '800';
  color?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 1100,
  formatValue = String,
  fontSize = 28,
  fontWeight = '700',
  color,
}) => {
  const progress = useSharedValue(0);
  const [displayValue, setDisplayValue] = useState(0);
  const [trackedValue, setTrackedValue] = useState(value);

  if (trackedValue !== value) {
    setTrackedValue(value);
    setDisplayValue(0);
  }

  useEffect(() => {
    cancelAnimation(progress);
    progress.set(0);

    progress.set(
      withTiming(value, {
        duration,
        easing: Easing.out(Easing.cubic),
      }),
    );
  }, [duration, progress, value]);

  useAnimatedReaction(
    () => progress.get(),
    current => {
      scheduleOnRN(setDisplayValue, current);
    },
  );

  return (
    <Text fontSize={fontSize} fontWeight={fontWeight} color={color}>
      {formatValue(displayValue)}
    </Text>
  );
};
