import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  hitSlop: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1.5,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gradient: {
    ...StyleSheet.absoluteFill,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    box: (
      size: number,
      backgroundColor: string,
      borderColor: string,
      shadowColor: string,
      shadowOpacity: number,
      elevation: number,
    ) => ({
      ...styles.box,
      backgroundColor,
      borderColor,
      elevation,
      height: size,
      shadowColor,
      shadowOffset: {width: 0, height: 0},
      shadowOpacity,
      shadowRadius: 10,
      width: size,
    }),
  };
};
