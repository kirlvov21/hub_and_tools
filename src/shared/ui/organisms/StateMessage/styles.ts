import {StyleSheet} from 'react-native';

import {COLORS} from '@shared/constants/colors';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: COLORS.common.transparent,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  content: {
    alignItems: 'center',
    gap: 8,
    maxWidth: 320,
    width: '100%',
  },
  text: {
    textAlign: 'center',
  },
  action: {
    marginTop: 16,
    minWidth: 160,
  },
});

export const useStyles = () => styles;
