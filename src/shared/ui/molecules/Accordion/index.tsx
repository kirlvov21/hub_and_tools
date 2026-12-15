import React, {useState} from 'react';
import {LayoutChangeEvent, Pressable, View} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {COLORS} from '@shared/constants/colors';
import {Icon} from '@shared/ui/atoms/Icon';
import {Text} from '@shared/ui/atoms/Text';

import {useStyles} from './styles';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  expandContent?: boolean;
}

const ANIMATION_CONFIG = {
  duration: 260,
  easing: Easing.out(Easing.cubic),
};

export const Accordion: React.FC<AccordionProps> = ({
  title,
  children,
  defaultExpanded = true,
  expandContent = false,
}) => {
  const styles = useStyles();
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const contentHeight = useSharedValue(0);
  const progress = useSharedValue(defaultExpanded ? 1 : 0);
  const hasMeasured = useSharedValue(false);

  const contentStyle = useAnimatedStyle(() => {
    if (!hasMeasured.get()) {
      return {
        overflow: 'hidden',
      };
    }

    const isFullyOpen = progress.get() >= 1;

    if (isFullyOpen) {
      return {
        opacity: 1,
        overflow: 'visible',
      };
    }

    return {
      height: contentHeight.get() * progress.get(),
      opacity: progress.get(),
      overflow: 'hidden',
    };
  });

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{rotate: `${90 + (1 - progress.get()) * 180}deg`}],
  }));

  const handleContentLayout = (event: LayoutChangeEvent) => {
    const nextHeight = event.nativeEvent.layout.height;

    if (nextHeight <= 0) {
      return;
    }

    contentHeight.set(nextHeight);

    if (!hasMeasured.get()) {
      hasMeasured.set(true);
    }
  };

  const handleToggle = () => {
    const nextExpanded = !isExpanded;
    setIsExpanded(nextExpanded);
    progress.set(withTiming(nextExpanded ? 1 : 0, ANIMATION_CONFIG));
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handleToggle}
        style={[styles.header, expandContent && styles.expandHeader]}>
        <Text
          fontSize={13}
          fontWeight="700"
          color={COLORS.text.secondary}
          style={styles.title}>
          {title}
        </Text>
        <Animated.View style={[styles.chevron, chevronStyle]}>
          <Icon
            name="chevron"
            width={18}
            height={18}
            color={COLORS.icons.secondary}
          />
        </Animated.View>
      </Pressable>

      <Animated.View style={[styles.content, contentStyle]}>
        <View onLayout={handleContentLayout}>{children}</View>
      </Animated.View>
    </View>
  );
};
