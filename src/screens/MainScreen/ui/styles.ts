import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  screenContent: {
    paddingBottom: 0,
    paddingHorizontal: 0,
  },
  container: {
    flexGrow: 1,
    gap: 24,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  deepLinksSection: {
    marginHorizontal: -16,
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    width: '100%',
  },
  headerTitle: {
    letterSpacing: 0.4,
    textAlign: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    gap: 10,
  },
  localInterface: {
    gap: 12,
  },
  modules: {
    flexDirection: 'row',
    gap: 12,
  },
  moduleSlot: {
    flex: 1,
    minWidth: 0,
  },
  taskList: {
    gap: 8,
  },
});

export const useStyles = () => ({
  ...styles,
  container: (bottomInset: number) => ({
    ...styles.container,
    paddingBottom: 24 + bottomInset,
  }),
});
