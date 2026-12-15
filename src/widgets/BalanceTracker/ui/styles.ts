import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    flex: 1,
    gap: 8,
    minHeight: 300,
    minWidth: 0,
    overflow: 'hidden',
    padding: 14,
  },
  header: {
    gap: 2,
  },
  balanceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  trendBadge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  chart: {
    flex: 1,
    minHeight: 0,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 10,
  },
});

export const useStyles = () => {
  return {
    ...styles,
    card: (borderColor: string) => ({
      ...styles.card,
      borderColor,
    }),
    trendBadge: (backgroundColor: string) => ({
      ...styles.trendBadge,
      backgroundColor,
    }),
    actionButton: (borderColor: string, backgroundColor: string) => ({
      ...styles.actionButton,
      backgroundColor,
      borderColor,
    }),
  };
};
