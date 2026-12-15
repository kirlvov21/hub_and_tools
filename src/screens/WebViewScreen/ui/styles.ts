import {StyleSheet} from 'react-native';

import {COLORS} from '@shared/constants/colors';

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    backgroundColor: COLORS.common.transparent,
    borderBottomColor: COLORS.strokes.default,
  },
  backButton: {
    paddingVertical: 4,
    paddingRight: 12,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 48,
  },
  webViewContainer: {
    backgroundColor: COLORS.BG.primary,
    flex: 1,
    position: 'relative',
  },
  webView: {
    backgroundColor: COLORS.BG.primary,
    flex: 1,
  },
  progressOverlay: {
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 10,
  },
  issueOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: COLORS.BG.primary,
    zIndex: 5,
  },
});

export const useStyles = () => ({
  ...styles,
  webView: (opacity: number) => ({
    ...styles.webView,
    opacity,
  }),
});
