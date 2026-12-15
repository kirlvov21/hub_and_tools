import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    borderRadius: 16,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  gradient: {
    ...StyleSheet.absoluteFill,
    borderRadius: 16,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 20,
    textAlign: 'center',
  },
});

export const useStyles = () => {
  return {
    ...styles,
    wrapper: (
      backgroundColor: string,
      borderColor: string,
      borderWidth: number,
      height: number,
      opacity: number,
      shadowColor: string,
      shadowOpacity: number,
      elevation: number,
    ) => ({
      ...styles.wrapper,
      backgroundColor,
      borderColor,
      borderWidth,
      elevation,
      height,
      opacity,
      shadowColor,
      shadowOffset: {width: 0, height: 0},
      shadowOpacity,
      shadowRadius: 16,
    }),
    text: (color: string) => ({
      ...styles.text,
      color,
    }),
  };
};
