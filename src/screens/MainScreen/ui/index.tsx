import React from 'react';
import {ScrollView, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {BalanceTracker} from '@widgets/BalanceTracker';
import {WebViewDeepLinks} from '@widgets/WebViewDeepLinks';

import {SendModal} from '@features/Send';
import {TopUpModal} from '@features/TopUp';

import {
  StatusMetric,
  selectApiStatus,
  selectAppPerformance,
  selectSystemStatusLoading,
} from '@entities/SystemStatus';
import {
  TaskItem,
  TaskProgress,
  selectCompletedTasksCount,
  selectTasks,
  selectTasksCount,
  selectTasksProgress,
  setTaskCompleted,
} from '@entities/Task';

import {ModalKey} from '@shared/config/modalEnum';
import {openModal} from '@shared/lib/modal';
import {useAppDispatch, useAppSelector} from '@shared/lib/redux';
import {Text} from '@shared/ui/atoms/Text';
import {Accordion} from '@shared/ui/molecules/Accordion';
import {ScreenContainer} from '@shared/ui/templates/ScreenContainer';

import {useStyles} from './styles';

export const MainScreen: React.FC = () => {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();

  const tasks = useAppSelector(selectTasks);
  const completedTasksCount = useAppSelector(selectCompletedTasksCount);
  const tasksCount = useAppSelector(selectTasksCount);
  const tasksProgress = useAppSelector(selectTasksProgress);

  const apiStatus = useAppSelector(selectApiStatus);
  const appPerformance = useAppSelector(selectAppPerformance);
  const isSystemStatusLoading = useAppSelector(selectSystemStatusLoading);

  const handleTopUpPress = () => {
    dispatch(
      openModal({
        key: ModalKey.TopUpModal,
        component: <TopUpModal />,
      }),
    );
  };

  const handleSendPress = () => {
    dispatch(
      openModal({
        key: ModalKey.SendModal,
        component: <SendModal />,
      }),
    );
  };

  let apiStatusValue: string | null = null;
  if (apiStatus === 'ok') {
    apiStatusValue = 'OK';
  } else if (apiStatus === 'error') {
    apiStatusValue = 'Error';
  }

  let apiTone: 'neutral' | 'success' | 'error' = 'neutral';
  if (apiStatus === 'ok') {
    apiTone = 'success';
  } else if (apiStatus === 'error') {
    apiTone = 'error';
  }

  let performanceValue: string | null = null;
  if (appPerformance !== null) {
    performanceValue = `${appPerformance.toFixed(1)}%`;
  }

  let performanceTone: 'neutral' | 'success' = 'neutral';
  if (appPerformance !== null && appPerformance >= 99) {
    performanceTone = 'success';
  }

  return (
    <ScreenContainer contentStyle={styles.screenContent}>
      <ScrollView
        contentContainerStyle={styles.container(insets.bottom)}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text fontSize={28} fontWeight="700" style={styles.headerTitle}>
            Partner Portal
          </Text>
        </View>

        <View style={styles.statusRow}>
          <StatusMetric
            isLoading={isSystemStatusLoading || apiStatus === 'loading'}
            label="API Status"
            tone={apiTone}
            value={apiStatusValue}
          />
          <StatusMetric
            isLoading={isSystemStatusLoading || appPerformance === null}
            label="App Performance"
            tone={performanceTone}
            value={performanceValue}
          />
        </View>

        <View style={styles.deepLinksSection}>
          <Accordion expandContent title="Interactive WebView Deep Links">
            <WebViewDeepLinks />
          </Accordion>
        </View>

        <Accordion title="Local Interface">
          <View style={styles.localInterface}>
            <View style={styles.modules}>
              <View style={styles.moduleSlot}>
                <BalanceTracker
                  onSendPress={handleSendPress}
                  onTopUpPress={handleTopUpPress}
                />
              </View>
            </View>

            <TaskProgress
              completedCount={completedTasksCount}
              progress={tasksProgress}
              totalCount={tasksCount}
            />

            <View style={styles.taskList}>
              {tasks.map(task => (
                <TaskItem
                  key={task.id}
                  completed={task.completed}
                  onToggle={completed =>
                    dispatch(setTaskCompleted({id: task.id, completed}))
                  }
                  title={task.title}
                />
              ))}
            </View>
          </View>
        </Accordion>
      </ScrollView>
    </ScreenContainer>
  );
};
