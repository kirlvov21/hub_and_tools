import React, {useState} from 'react';
import {
  StyleProp,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import {COLORS} from '@shared/constants/colors';
import {Text} from '@shared/ui/atoms/Text';

import {useStyles} from './styles';

interface InputProps extends Omit<TextInputProps, 'editable' | 'style'> {
  label?: string;
  errorText?: string;
  isDisabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}

export const Input: React.FC<InputProps> = ({
  label,
  errorText,
  isDisabled = false,
  containerStyle,
  inputStyle,
  onBlur,
  onFocus,
  placeholderTextColor = COLORS.text.secondary,
  ...inputProps
}) => {
  const styles = useStyles();
  const [isFocused, setIsFocused] = useState(false);

  const hasError = Boolean(errorText);
  const borderColor = hasError
    ? COLORS.error.stroke
    : isFocused
      ? COLORS.strokes.focus
      : COLORS.strokes.default;
  const textColor = hasError ? COLORS.error.error : COLORS.text.primary;
  const opacity = isDisabled ? 0.55 : 1;

  return (
    <View style={[styles.root, containerStyle]}>
      {label ? (
        <Text
          color={COLORS.text.secondary}
          fontSize={13}
          fontWeight="600"
          style={styles.label}>
          {label}
        </Text>
      ) : null}

      <View style={styles.field(COLORS.input.bg, borderColor, opacity)}>
        <TextInput
          {...inputProps}
          allowFontScaling={false}
          editable={!isDisabled}
          onBlur={event => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          onFocus={event => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          placeholderTextColor={placeholderTextColor}
          style={[styles.input(textColor), inputStyle]}
        />
      </View>

      {hasError ? (
        <Text
          color={COLORS.error.error}
          fontSize={12}
          fontWeight="500"
          style={styles.error}>
          {errorText}
        </Text>
      ) : null}
    </View>
  );
};
