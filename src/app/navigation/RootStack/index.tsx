import React from 'react';

import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {MainScreen} from '@screens/MainScreen';
import {WebViewScreen} from '@screens/WebViewScreen';

import {RootStackParamList} from '@shared/config/types/navigation/RootStackParams';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="MainScreen" component={MainScreen} />
      <Stack.Screen name="WebViewScreen" component={WebViewScreen} />
    </Stack.Navigator>
  );
};
