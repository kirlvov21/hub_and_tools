import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  root: {
    gap: 8,
    width: '100%',
  },
  label: {
    letterSpacing: 0.2,
  },
  field: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 52,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 20,
    paddingVertical: 14,
  },
  error: {
    letterSpacing: 0.1,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    field: (backgroundColor: string, borderColor: string, opacity: number) => ({
      ...styles.field,
      backgroundColor,
      borderColor,
      opacity,
    }),
    input: (color: string) => ({
      ...styles.input,
      color,
    }),
  };
};
