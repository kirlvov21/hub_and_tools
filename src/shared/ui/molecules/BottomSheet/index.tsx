import React, {ReactElement, useEffect} from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import {GestureDetector, usePanGesture} from 'react-native-gesture-handler';
import {
  KeyboardStickyView,
  useKeyboardState,
} from 'react-native-keyboard-controller';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {scheduleOnRN} from 'react-native-worklets';

import {COLORS} from '@shared/constants/colors';
import {SCREEN_HEIGHT} from '@shared/constants/screenSize';
import {closeAllModals} from '@shared/lib/modal';
import {useAppDispatch} from '@shared/lib/redux';

import {useStyles} from './styles';

interface BottomSheetProps {
  children: ReactElement | ReactElement[];
  isLoading?: boolean;
  onClose?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  overlayStyle?: StyleProp<ViewStyle>;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  children,
  isLoading = false,
  onClose,
  containerStyle,
  overlayStyle,
}) => {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const isKeyboardVisible = useKeyboardState(state => state.isVisible);

  const translateY = useSharedValue(SCREEN_HEIGHT);
  const startY = useSharedValue(0);

  useEffect(() => {
    translateY.set(withTiming(0, {duration: 250}));
  }, [translateY]);

  const handleClose = () => {
    Keyboard.dismiss();
    onClose?.();
    dispatch(closeAllModals());
  };

  const panGesture = usePanGesture({
    onActivate: () => {
      startY.set(translateY.get());
    },
    onUpdate: event => {
      const nextTranslateY = startY.get() + event.translationY;
      if (nextTranslateY >= 0) {
        translateY.set(nextTranslateY);
      }
    },
    onDeactivate: event => {
      if (event.canceled) {
        translateY.set(withTiming(0, {duration: 250}));
        return;
      }

      const shouldClose = event.translationY > 100 || event.velocityY > 500;

      if (shouldClose) {
        translateY.set(
          withTiming(SCREEN_HEIGHT, {duration: 250}, finished => {
            if (finished) {
              scheduleOnRN(handleClose);
            }
          }),
        );
        return;
      }

      translateY.set(withTiming(0, {duration: 250}));
    },
  });

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{translateY: translateY.get()}],
  }));

  return (
    <View style={[styles.overlay, overlayStyle]}>
      <Pressable onPress={handleClose} style={styles.backdrop} />

      <KeyboardStickyView style={styles.sticky}>
        <Animated.View
          style={[
            styles.container(COLORS.BG.secondary),
            animatedContainerStyle,
          ]}>
          <GestureDetector gesture={panGesture}>
            <View style={styles.handleContainer}>
              <View style={styles.handle(COLORS.modal.handle)} />
            </View>
          </GestureDetector>

          {isLoading ? (
            <View style={styles.loader}>
              <ActivityIndicator color={COLORS.icons.primary} />
            </View>
          ) : (
            <ScrollView
              bounces={false}
              contentContainerStyle={[
                styles.contentContainer(insets.bottom, isKeyboardVisible),
                containerStyle,
              ]}
              keyboardDismissMode="on-drag"
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              style={styles.content}>
              {children}
            </ScrollView>
          )}
        </Animated.View>
      </KeyboardStickyView>
    </View>
  );
};
