import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  panel: {
    flex: 1,
  },
  content: {
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  valueRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    minHeight: 22,
  },
  dot: {
    borderRadius: 999,
    height: 8,
    width: 8,
  },
  skeleton: {
    borderRadius: 6,
    height: 14,
    width: 52,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    dot: (backgroundColor: string) => ({
      ...styles.dot,
      backgroundColor,
    }),
    skeleton: (backgroundColor: string) => ({
      ...styles.skeleton,
      backgroundColor,
    }),
  };
};
