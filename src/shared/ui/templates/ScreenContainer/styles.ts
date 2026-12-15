import {StyleSheet, ViewStyle} from 'react-native';

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
});

export const useStyles = () => ({
  ...styles,
  solid: (backgroundColor: string): ViewStyle => ({
    ...styles.fill,
    backgroundColor,
  }),
});
