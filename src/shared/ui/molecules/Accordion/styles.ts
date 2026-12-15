import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  expandHeader: {
    paddingHorizontal: 16,
  },
  title: {
    flex: 1,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  chevron: {
    alignItems: 'center',
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  content: {
    overflow: 'visible',
  },
});

export const useStyles = () => styles;
