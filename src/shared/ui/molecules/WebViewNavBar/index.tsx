import React from 'react';
import {Pressable, View} from 'react-native';

import {COLORS} from '@shared/constants/colors';
import {Icon} from '@shared/ui/atoms/Icon';

import {useStyles} from './styles';

interface WebViewNavBarProps {
  canGoBack: boolean;
  canGoForward: boolean;
  onGoBack: () => void;
  onGoForward: () => void;
}

export const WebViewNavBar: React.FC<WebViewNavBarProps> = ({
  canGoBack,
  canGoForward,
  onGoBack,
  onGoForward,
}) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityLabel="Go back"
        disabled={!canGoBack}
        onPress={onGoBack}
        style={styles.button(!canGoBack)}>
        <Icon
          name="chevron"
          width={22}
          height={22}
          rotation={180}
          color={canGoBack ? COLORS.icons.primary : COLORS.icons.secondary}
        />
      </Pressable>

      <Pressable
        accessibilityLabel="Go forward"
        disabled={!canGoForward}
        onPress={onGoForward}
        style={styles.button(!canGoForward)}>
        <Icon
          name="chevron"
          width={22}
          height={22}
          color={canGoForward ? COLORS.icons.primary : COLORS.icons.secondary}
        />
      </Pressable>
    </View>
  );
};
