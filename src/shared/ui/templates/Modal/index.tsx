import React from 'react';
import {View} from 'react-native';

import {COLORS} from '@shared/constants/colors';
import {selectOpenedModal} from '@shared/lib/modal';
import {useAppSelector} from '@shared/lib/redux';

import {useStyles} from './styles';

export const Modal: React.FC = () => {
  const styles = useStyles();
  const {component: Component} = useAppSelector(selectOpenedModal);

  if (!Component) {
    return null;
  }

  return (
    <View style={styles.childrenWrapper(COLORS.modal.overlay)}>
      {Component}
    </View>
  );
};
