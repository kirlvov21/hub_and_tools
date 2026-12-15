import React from 'react';
import {View} from 'react-native';

import {COLORS} from '@shared/constants/colors';
import {Text} from '@shared/ui/atoms/Text';
import {DefaultButton} from '@shared/ui/molecules/DefaultButton';

import {useStyles} from './styles';

interface StateMessageProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onActionPress?: () => void;
  isActionLoading?: boolean;
}

export const StateMessage: React.FC<StateMessageProps> = ({
  title,
  description,
  actionLabel,
  onActionPress,
  isActionLoading = false,
}) => {
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text fontSize={20} fontWeight="700" style={styles.text}>
          {title}
        </Text>
        {description ? (
          <Text fontSize={14} color={COLORS.text.secondary} style={styles.text}>
            {description}
          </Text>
        ) : null}
        {actionLabel && onActionPress ? (
          <DefaultButton
            text={actionLabel}
            onPress={onActionPress}
            viewStyle={styles.action}
            isDisabled={isActionLoading}
            isLoading={isActionLoading}
          />
        ) : null}
      </View>
    </View>
  );
};
