import React from 'react';
import {Image, Pressable} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import {Brand} from '../../model/types';
import {useStyles} from './styles';

interface BrandWebViewButtonProps {
  brand: Brand;
  onPress: (brand: Brand) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const BrandWebViewButton: React.FC<BrandWebViewButtonProps> = ({
  brand,
  onPress,
}) => {
  const styles = useStyles();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.get()}],
  }));

  const handlePressIn = () => {
    scale.set(withSpring(0.97, {damping: 18, stiffness: 300}));
  };

  const handlePressOut = () => {
    scale.set(withSpring(1, {damping: 18, stiffness: 300}));
  };

  return (
    <AnimatedPressable
      onPress={() => onPress(brand)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.wrapper(brand.backgroundColor, brand.accentColor),
        animatedStyle,
      ]}>
      <Image
        source={brand.logo}
        style={styles.logo(brand.logoWidth, brand.logoHeight)}
        resizeMode="contain"
      />
    </AnimatedPressable>
  );
};
