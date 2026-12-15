import React from 'react';
import {StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {DefaultTheme, NavigationContainer} from '@react-navigation/native';

import {COLORS} from '@shared/constants/colors';
import {ProviderHOC} from '@shared/lib/compose';

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.BG.primary,
  },
});

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.BG.primary,
    card: COLORS.BG.secondary,
    text: COLORS.text.primary,
    border: COLORS.strokes.default,
    primary: COLORS.icons.primary,
  },
};

export const withNavigation: ProviderHOC = Component => {
  const WithNavigationProvider: React.FC = () => (
    <GestureHandlerRootView style={styles.root}>
      <KeyboardProvider
        navigationBarTranslucent
        preload={false}
        statusBarTranslucent>
        <SafeAreaProvider>
          <NavigationContainer theme={navigationTheme}>
            <Component />
          </NavigationContainer>
        </SafeAreaProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );

  return WithNavigationProvider;
};
