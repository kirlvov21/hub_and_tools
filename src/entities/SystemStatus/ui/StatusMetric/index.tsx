import React, {useEffect} from 'react';
import {View} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import {COLORS} from '@shared/constants/colors';
import {GlassPanel} from '@shared/ui/atoms/GlassPanel';
import {Text} from '@shared/ui/atoms/Text';

import {useStyles} from './styles';

interface StatusMetricProps {
  label: string;
  value: string | null;
  isLoading?: boolean;
  tone?: 'neutral' | 'success' | 'error';
}

export const StatusMetric: React.FC<StatusMetricProps> = ({
  label,
  value,
  isLoading = false,
  tone = 'neutral',
}) => {
  const styles = useStyles();
  const pulse = useSharedValue(0.45);

  useEffect(() => {
    if (!isLoading) {
      pulse.set(0.45);
      return;
    }

    pulse.set(
      withRepeat(
        withTiming(1, {duration: 700, easing: Easing.inOut(Easing.quad)}),
        -1,
        true,
      ),
    );
  }, [isLoading, pulse]);

  const skeletonStyle = useAnimatedStyle(() => ({
    opacity: pulse.get(),
  }));

  const dotColor =
    tone === 'success'
      ? COLORS.success.success
      : tone === 'error'
        ? COLORS.error.error
        : COLORS.icons.secondary;

  const valueColor =
    tone === 'success'
      ? COLORS.success.success
      : tone === 'error'
        ? COLORS.error.error
        : COLORS.text.primary;

  return (
    <GlassPanel intensity={30} style={styles.panel}>
      <View style={styles.content}>
        <Text color={COLORS.text.secondary} fontSize={12} fontWeight="600">
          {label}
        </Text>
        <View style={styles.valueRow}>
          {isLoading || !value ? (
            <Animated.View
              style={[styles.skeleton(COLORS.strokes.default), skeletonStyle]}
            />
          ) : (
            <>
              <View style={styles.dot(dotColor)} />
              <Text color={valueColor} fontSize={15} fontWeight="700">
                {value}
              </Text>
            </>
          )}
        </View>
      </View>
    </GlassPanel>
  );
};
