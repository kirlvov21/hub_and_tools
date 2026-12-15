import React, {useMemo, useState} from 'react';
import {LayoutChangeEvent, View} from 'react-native';
import Svg, {Defs, LinearGradient, Path, Stop} from 'react-native-svg';

import {COLORS} from '@shared/constants/colors';

import {useStyles} from './styles';

interface SparklineChartProps {
  points: number[];
  strokeColor?: string;
  fillColor?: string;
}

type Point = {
  x: number;
  y: number;
};

type ChartBounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const buildSmoothLinePath = (coords: Point[], bounds: ChartBounds) => {
  if (coords.length === 0) {
    return '';
  }

  if (coords.length === 2) {
    return `M ${coords[0].x} ${coords[0].y} L ${coords[1].x} ${coords[1].y}`;
  }

  let path = `M ${coords[0].x} ${coords[0].y}`;

  for (let index = 0; index < coords.length - 1; index += 1) {
    const current = coords[index];
    const next = coords[index + 1];
    const previous = coords[index - 1] ?? current;
    const afterNext = coords[index + 2] ?? next;

    const controlPoint1X = clamp(
      current.x + (next.x - previous.x) / 6,
      bounds.minX,
      bounds.maxX,
    );
    const controlPoint1Y = clamp(
      current.y + (next.y - previous.y) / 6,
      bounds.minY,
      bounds.maxY,
    );
    const controlPoint2X = clamp(
      next.x - (afterNext.x - current.x) / 6,
      bounds.minX,
      bounds.maxX,
    );
    const controlPoint2Y = clamp(
      next.y - (afterNext.y - current.y) / 6,
      bounds.minY,
      bounds.maxY,
    );

    path += ` C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${next.x} ${next.y}`;
  }

  return path;
};

const buildPaths = (points: number[], width: number, height: number) => {
  if (points.length < 2 || width <= 0 || height <= 0) {
    return {linePath: '', areaPath: ''};
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const stepX = width / (points.length - 1);
  const paddingY = 6;
  const bounds: ChartBounds = {
    minX: 0,
    maxX: width,
    minY: paddingY,
    maxY: height - paddingY,
  };

  const coords = points.map((point, index) => {
    const x = index * stepX;
    const y =
      bounds.maxY - ((point - min) / range) * (bounds.maxY - bounds.minY);

    return {x, y};
  });

  const linePath = buildSmoothLinePath(coords, bounds);
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height} L ${
    coords[0].x
  } ${height} Z`;

  return {linePath, areaPath};
};

export const SparklineChart: React.FC<SparklineChartProps> = ({
  points,
  strokeColor = COLORS.chart.stroke,
  fillColor = COLORS.chart.fill,
}) => {
  const styles = useStyles();
  const [size, setSize] = useState({width: 0, height: 0});

  const handleLayout = (event: LayoutChangeEvent) => {
    const {width, height} = event.nativeEvent.layout;
    setSize({width, height});
  };

  const {linePath, areaPath} = useMemo(
    () => buildPaths(points, size.width, size.height),
    [points, size.height, size.width],
  );

  return (
    <View onLayout={handleLayout} style={styles.container}>
      {size.width > 0 && size.height > 0 ? (
        <Svg
          height={size.height}
          style={styles.svg}
          viewBox={`0 0 ${size.width} ${size.height}`}
          width={size.width}>
          <Defs>
            <LinearGradient id="sparklineFill" x1="0" x2="0" y1="0" y2="1">
              <Stop offset="0%" stopColor={fillColor} stopOpacity={0.28} />
              <Stop offset="100%" stopColor={fillColor} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          {areaPath ? <Path d={areaPath} fill="url(#sparklineFill)" /> : null}
          {linePath ? (
            <Path
              d={linePath}
              fill="none"
              stroke={strokeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
            />
          ) : null}
        </Svg>
      ) : null}
    </View>
  );
};
