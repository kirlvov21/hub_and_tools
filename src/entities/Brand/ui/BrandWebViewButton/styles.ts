import {ImageStyle, StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    borderRadius: 28,
    borderWidth: 1.5,
    elevation: 10,
    height: 64,
    justifyContent: 'center',
    paddingHorizontal: 24,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.55,
    shadowRadius: 14,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    wrapper: (backgroundColor: string, accentColor: string) => ({
      ...styles.wrapper,
      backgroundColor,
      borderColor: accentColor,
      shadowColor: accentColor,
    }),
    logo: (width: number, height: number): ImageStyle => ({
      height,
      width,
    }),
  };
};
