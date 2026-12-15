import React, {useEffect} from 'react';
import {Pressable, StyleProp, ViewStyle} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import {LinearGradient} from 'expo-linear-gradient';

import {COLORS} from '@shared/constants/colors';
import {Icon} from '@shared/ui/atoms/Icon';

import {useStyles} from './styles';

const CHECK_GRADIENT_START = {x: 0, y: 0.5};
const CHECK_GRADIENT_END = {x: 1, y: 0.5};

const TOGGLE_CONFIG = {
  duration: 180,
  easing: Easing.out(Easing.cubic),
};

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  isDisabled?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  isDisabled = false,
  size = 24,
  style,
}) => {
  const styles = useStyles();
  const progress = useSharedValue(checked ? 1 : 0);
  const checkProgress = useSharedValue(checked ? 1 : 0);
  const pressScale = useSharedValue(1);

  useEffect(() => {
    progress.set(withTiming(checked ? 1 : 0, TOGGLE_CONFIG));

    if (checked) {
      checkProgress.set(0);
      checkProgress.set(
        withSpring(1, {
          damping: 13,
          stiffness: 260,
          mass: 0.55,
        }),
      );
    } else {
      checkProgress.set(
        withTiming(0, {
          duration: 110,
          easing: Easing.in(Easing.cubic),
        }),
      );
    }
  }, [checkProgress, checked, progress]);

  const boxAnimatedStyle = useAnimatedStyle(() => {
    const value = progress.get();

    return {
      borderColor: interpolateColor(
        value,
        [0, 1],
        [COLORS.strokes.default, COLORS.strokes.focus],
      ),
      transform: [
        {
          scale: pressScale.get() * interpolate(value, [0, 1], [1, 1.04]),
        },
      ],
    };
  });

  const checkAnimatedStyle = useAnimatedStyle(() => {
    const value = checkProgress.get();

    return {
      opacity: value,
      transform: [
        {scale: interpolate(value, [0, 1], [0.4, 1])},
        {rotate: `${interpolate(value, [0, 1], [-18, 0])}deg`},
      ],
    };
  });

  const gradientAnimatedStyle = useAnimatedStyle(() => ({
    opacity: progress.get(),
  }));

  const handlePressIn = () => {
    if (!isDisabled) {
      pressScale.set(withSpring(0.92, {damping: 18, stiffness: 320}));
    }
  };

  const handlePressOut = () => {
    pressScale.set(withSpring(1, {damping: 18, stiffness: 320}));
  };

  const handlePress = () => {
    if (!isDisabled) {
      onChange(!checked);
    }
  };

  const iconSize = Math.round(size * 0.58);

  return (
    <AnimatedPressable
      accessibilityRole="checkbox"
      accessibilityState={{checked, disabled: isDisabled}}
      disabled={isDisabled}
      hitSlop={8}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.hitSlop, style]}>
      <Animated.View
        style={[
          styles.box(
            size,
            COLORS.input.bg,
            COLORS.strokes.default,
            COLORS.common.transparent,
            0,
            0,
          ),
          boxAnimatedStyle,
          isDisabled ? styles.disabled : null,
        ]}>
        <Animated.View
          pointerEvents="none"
          style={[styles.gradient, gradientAnimatedStyle]}>
          <LinearGradient
            colors={[
              COLORS.gradients.primaryButton.start,
              COLORS.gradients.primaryButton.end,
            ]}
            end={CHECK_GRADIENT_END}
            start={CHECK_GRADIENT_START}
            style={styles.gradient}
          />
        </Animated.View>

        <Animated.View style={[styles.icon, checkAnimatedStyle]}>
          <Icon
            color={COLORS.text.contrastPrimary}
            height={iconSize}
            name="check"
            width={iconSize}
          />
        </Animated.View>
      </Animated.View>
    </AnimatedPressable>
  );
};
