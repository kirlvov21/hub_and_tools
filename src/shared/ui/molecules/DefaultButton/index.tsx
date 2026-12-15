import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import {LinearGradient} from 'expo-linear-gradient';

import {COLORS} from '@shared/constants/colors';
import {Text} from '@shared/ui/atoms/Text';

import {useStyles} from './styles';

const BUTTON_GRADIENT_START = {x: 0, y: 0.5};
const BUTTON_GRADIENT_END = {x: 1, y: 0.5};

interface DefaultButtonProps {
  text?: string;
  onPress?: () => void;
  buttonType?: 'primary' | 'secondary';
  children?: React.ReactNode;
  viewStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  isDisabled?: boolean;
  height?: number;
  isLoading?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const DefaultButton: React.FC<DefaultButtonProps> = ({
  text,
  buttonType = 'primary',
  onPress,
  children,
  viewStyle,
  textStyle,
  isDisabled = false,
  height = 52,
  isLoading = false,
}) => {
  const styles = useStyles();
  const scale = useSharedValue(1);

  const blocked = isDisabled || isLoading;
  const isPrimary = buttonType === 'primary';
  const showGradient = isPrimary && !isDisabled;

  const backgroundColor = showGradient
    ? COLORS.gradients.primaryButton.end
    : isPrimary
      ? COLORS.buttons.primaryBgDisabled
      : COLORS.buttons.secondaryBg;
  const borderColor = isPrimary
    ? COLORS.common.transparent
    : COLORS.strokes.focus;
  const borderWidth = isPrimary ? 0 : 1;
  const textColor = isPrimary
    ? COLORS.text.contrastPrimary
    : COLORS.text.primary;
  const opacity = !isPrimary && blocked ? 0.5 : 1;
  const shadowOpacity = blocked ? 0 : showGradient ? 0.55 : 0.22;
  const elevation = shadowOpacity === 0 ? 0 : showGradient ? 10 : 4;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.get()}],
  }));

  const handlePressIn = () => {
    if (!blocked) {
      scale.set(withSpring(0.97, {damping: 18, stiffness: 300}));
    }
  };

  const handlePressOut = () => {
    scale.set(withSpring(1, {damping: 18, stiffness: 300}));
  };

  return (
    <AnimatedPressable
      disabled={blocked}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.wrapper(
          backgroundColor,
          borderColor,
          borderWidth,
          height,
          opacity,
          COLORS.glow,
          shadowOpacity,
          elevation,
        ),
        animatedStyle,
        viewStyle,
      ]}>
      {showGradient ? (
        <LinearGradient
          colors={[
            COLORS.gradients.primaryButton.start,
            COLORS.gradients.primaryButton.end,
          ]}
          end={BUTTON_GRADIENT_END}
          pointerEvents="none"
          start={BUTTON_GRADIENT_START}
          style={styles.gradient}
        />
      ) : null}
      {isLoading ? (
        <ActivityIndicator color={textColor} />
      ) : text ? (
        <Text style={[styles.text(textColor), textStyle]}>{text}</Text>
      ) : (
        children
      )}
    </AnimatedPressable>
  );
};
