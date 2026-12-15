import {StyleSheet, TextStyle} from 'react-native';

const styles = StyleSheet.create({
  text: {
    fontSize: 15,
    lineHeight: 22,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    text: ({
      color,
      fontSize,
      lineHeight,
      fontWeight,
    }: {
      color: string;
      fontSize: number;
      lineHeight?: number;
      fontWeight: TextStyle['fontWeight'];
    }) => ({
      ...styles.text,
      color,
      fontSize,
      lineHeight: lineHeight ?? Math.round(fontSize * 1.35),
      fontWeight,
    }),
  };
};
