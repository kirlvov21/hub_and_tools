import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    width: '100%',
  },
  svg: {
    flex: 1,
  },
});

export const useStyles = () => styles;
