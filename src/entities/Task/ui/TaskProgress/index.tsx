import React from 'react';
import {View} from 'react-native';

import {COLORS} from '@shared/constants/colors';
import {GlassPanel} from '@shared/ui/atoms/GlassPanel';
import {ProgressBar} from '@shared/ui/atoms/ProgressBar';
import {Text} from '@shared/ui/atoms/Text';

import {useStyles} from './styles';

interface TaskProgressProps {
  completedCount: number;
  totalCount: number;
  progress: number;
}

export const TaskProgress: React.FC<TaskProgressProps> = ({
  completedCount,
  totalCount,
  progress,
}) => {
  const styles = useStyles();

  return (
    <GlassPanel intensity={32}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text fontSize={14} fontWeight="700">
            Tasks progress
          </Text>
          <Text color={COLORS.text.secondary} fontSize={13} fontWeight="600">
            {completedCount}/{totalCount}
          </Text>
        </View>
        <ProgressBar
          color={COLORS.gradients.primaryButton.end}
          height={8}
          progress={progress}
          trackColor={COLORS.strokes.default}
        />
      </View>
    </GlassPanel>
  );
};
