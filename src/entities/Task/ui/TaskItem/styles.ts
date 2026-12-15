import {StyleSheet, TextStyle} from 'react-native';

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  titleWrap: {
    flex: 1,
  },
  titleWrapCompleted: {
    opacity: 0.72,
  },
});

export const useStyles = () => ({
  ...styles,
  title: (completed: boolean): TextStyle => ({
    textDecorationLine: completed ? 'line-through' : 'none',
  }),
});
