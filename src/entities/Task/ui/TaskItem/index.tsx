import React from 'react';
import {View} from 'react-native';

import {COLORS} from '@shared/constants/colors';
import {GlassPanel} from '@shared/ui/atoms/GlassPanel';
import {Text} from '@shared/ui/atoms/Text';
import {Checkbox} from '@shared/ui/molecules/Checkbox';

import {useStyles} from './styles';

interface TaskItemProps {
  title: string;
  completed: boolean;
  onToggle: (completed: boolean) => void;
  isDisabled?: boolean;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  title,
  completed,
  onToggle,
  isDisabled = false,
}) => {
  const styles = useStyles();

  return (
    <GlassPanel intensity={completed ? 16 : 28}>
      <View style={styles.content}>
        <Checkbox
          checked={completed}
          isDisabled={isDisabled}
          onChange={onToggle}
        />
        <View
          style={[
            styles.titleWrap,
            completed ? styles.titleWrapCompleted : null,
          ]}>
          <Text
            color={completed ? COLORS.text.secondary : COLORS.text.primary}
            fontSize={15}
            fontWeight="500"
            style={styles.title(completed)}>
            {title}
          </Text>
        </View>
      </View>
    </GlassPanel>
  );
};
