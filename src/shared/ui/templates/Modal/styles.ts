import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  childrenWrapper: {
    bottom: 0,
    flex: 1,
    left: 0,
    margin: 0,
    padding: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 5000,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    childrenWrapper: (backgroundColor: string) => ({
      ...styles.childrenWrapper,
      backgroundColor,
    }),
  };
};
