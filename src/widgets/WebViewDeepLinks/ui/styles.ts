import {StyleSheet} from 'react-native';

const CONTENT_INSET = 16;
const SHADOW_BLEED_Y = 18;

const styles = StyleSheet.create({
  list: {
    gap: 14,
    paddingHorizontal: CONTENT_INSET,
    paddingVertical: SHADOW_BLEED_Y,
  },
});

export const useStyles = () => styles;
