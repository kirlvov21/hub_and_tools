import React from 'react';
import {Pressable, View} from 'react-native';

import {LinearGradient} from 'expo-linear-gradient';

import {
  formatCurrency,
  selectWalletBalance,
  selectWalletChartPoints,
  selectWalletTrendPercent,
} from '@entities/Wallet';

import {COLORS} from '@shared/constants/colors';
import {useAppSelector} from '@shared/lib/redux';
import {Text} from '@shared/ui/atoms/Text';
import {AnimatedCounter} from '@shared/ui/molecules/AnimatedCounter';
import {SparklineChart} from '@shared/ui/molecules/SparklineChart';

import {useStyles} from './styles';

const CARD_GRADIENT_START = {x: 0, y: 1};
const CARD_GRADIENT_END = {x: 1, y: 0};
const CARD_GRADIENT_LOCATIONS = [0, 0.45, 1] as const;

interface BalanceTrackerProps {
  onTopUpPress?: () => void;
  onSendPress?: () => void;
}

export const BalanceTracker: React.FC<BalanceTrackerProps> = ({
  onTopUpPress,
  onSendPress,
}) => {
  const styles = useStyles();
  const balance = useAppSelector(selectWalletBalance);
  const trendPercent = useAppSelector(selectWalletTrendPercent);
  const chartPoints = useAppSelector(selectWalletChartPoints);

  const trendLabel = `${trendPercent > 0 ? '+' : ''}${trendPercent.toFixed(1)}%`;

  let trendBadgeBg: string = COLORS.success.successBg;
  let trendColor: string = COLORS.success.success;
  if (trendPercent < 0) {
    trendBadgeBg = COLORS.error.errorBg;
    trendColor = COLORS.error.error;
  }

  return (
    <LinearGradient
      colors={[
        COLORS.gradients.balanceTracker.start,
        COLORS.gradients.balanceTracker.mid,
        COLORS.gradients.balanceTracker.end,
      ]}
      end={CARD_GRADIENT_END}
      locations={CARD_GRADIENT_LOCATIONS}
      start={CARD_GRADIENT_START}
      style={styles.card(COLORS.strokes.default)}>
      <View style={styles.header}>
        <Text fontSize={14} fontWeight="700">
          Balance Tracker
        </Text>
        <Text fontSize={12} color={COLORS.text.secondary}>
          Balance
        </Text>
      </View>

      <View style={styles.balanceRow}>
        <AnimatedCounter
          value={balance}
          formatValue={formatCurrency}
          fontSize={24}
          fontWeight="700"
          color={COLORS.text.contrastPrimary}
        />
        <View style={styles.trendBadge(trendBadgeBg)}>
          <Text fontSize={11} fontWeight="700" color={trendColor}>
            {trendLabel}
          </Text>
        </View>
      </View>

      <View style={styles.chart}>
        <SparklineChart
          points={chartPoints}
          strokeColor={COLORS.chart.stroke}
          fillColor={COLORS.chart.fill}
        />
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onTopUpPress}
          style={styles.actionButton(
            COLORS.card.actionBorder,
            COLORS.card.actionBg,
          )}>
          <Text fontSize={13} fontWeight="600">
            Top Up
          </Text>
        </Pressable>
        <Pressable
          onPress={onSendPress}
          style={styles.actionButton(
            COLORS.card.actionBorder,
            COLORS.card.actionBg,
          )}>
          <Text fontSize={13} fontWeight="600">
            Send
          </Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};
