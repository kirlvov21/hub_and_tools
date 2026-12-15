import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  root: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  sheen: {
    ...StyleSheet.absoluteFill,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    root: (borderColor: string, backgroundColor: string) => ({
      ...styles.root,
      backgroundColor,
      borderColor,
    }),
  };
};
