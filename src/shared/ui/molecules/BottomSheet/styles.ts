import {StyleSheet} from 'react-native';

import {SCREEN_HEIGHT} from '@shared/constants/screenSize';

export const BUTTON_GLOW_INSET = 20;

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  sticky: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
  },
  container: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.9,
    minHeight: 200,
    overflow: 'visible',
    width: '100%',
  },
  handleContainer: {
    width: '100%',
  },
  handle: {
    alignSelf: 'center',
    borderRadius: 2,
    height: 4,
    marginBottom: 8,
    marginTop: 12,
    width: 40,
  },
  content: {
    flexGrow: 0,
    overflow: 'visible',
  },
  contentContainer: {
    overflow: 'visible',
    paddingHorizontal: 16,
  },
  loader: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    container: (backgroundColor: string) => ({
      ...styles.container,
      backgroundColor,
    }),
    contentContainer: (bottomInset: number, isKeyboardVisible: boolean) => ({
      ...styles.contentContainer,
      paddingBottom: isKeyboardVisible
        ? BUTTON_GLOW_INSET
        : BUTTON_GLOW_INSET + Math.max(16, bottomInset),
    }),
    handle: (backgroundColor: string) => ({
      ...styles.handle,
      backgroundColor,
    }),
  };
};
