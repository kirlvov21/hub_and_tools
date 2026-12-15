import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  track: {
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    transformOrigin: 'left center',
    width: '100%',
  },
});

export const useStyles = () => {
  return {
    ...styles,
    track: (backgroundColor: string, height: number) => ({
      ...styles.track,
      backgroundColor,
      height,
    }),
    fill: (color: string) => ({
      ...styles.fill,
      backgroundColor: color,
    }),
  };
};
