import {StyleSheet} from 'react-native';

import {COLORS} from '@shared/constants/colors';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: COLORS.BG.secondary,
    borderBottomColor: COLORS.strokes.default,
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  button: {
    alignItems: 'center',
    borderRadius: 10,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    button: (disabled: boolean) => ({
      ...styles.button,
      backgroundColor: disabled
        ? COLORS.BG.primary
        : COLORS.buttons.secondaryBg,
      opacity: disabled ? 0.45 : 1,
    }),
  };
};
