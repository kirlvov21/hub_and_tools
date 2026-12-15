import React, {useEffect} from 'react';

import {StatusBar} from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';

import {fetchSystemStatus} from '@entities/SystemStatus';

import {COLORS} from '@shared/constants/colors';
import {useAppDispatch} from '@shared/lib/redux';
import {Modal} from '@shared/ui/templates/Modal';

import {RootStack} from './navigation/RootStack';
import {withProviders} from './providers';

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(COLORS.BG.primary);
  }, []);

  useEffect(() => {
    void dispatch(fetchSystemStatus());
  }, [dispatch]);

  return (
    <>
      <StatusBar style="light" />
      <RootStack />
      <Modal />
    </>
  );
};

export default withProviders(App);
