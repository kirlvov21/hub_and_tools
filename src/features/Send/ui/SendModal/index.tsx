import React, {useState} from 'react';
import {View} from 'react-native';

import {
  formatCurrency,
  parseAmount,
  sanitizeAmountInput,
  selectWalletBalance,
  sendBalance,
} from '@entities/Wallet';

import {ModalKey} from '@shared/config/modalEnum';
import {COLORS} from '@shared/constants/colors';
import {closeModal} from '@shared/lib/modal';
import {useAppDispatch, useAppSelector} from '@shared/lib/redux';
import {Text} from '@shared/ui/atoms/Text';
import {BottomSheet} from '@shared/ui/molecules/BottomSheet';
import {DefaultButton} from '@shared/ui/molecules/DefaultButton';
import {Input} from '@shared/ui/molecules/Input';

import {useStyles} from './styles';

export const SendModal: React.FC = () => {
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const balance = useAppSelector(selectWalletBalance);

  const [amount, setAmount] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>();

  const handleClose = () => {
    dispatch(closeModal(ModalKey.SendModal));
  };

  const handleAmountChange = (value: string) => {
    setAmount(sanitizeAmountInput(value));
    if (errorText) {
      setErrorText(undefined);
    }
  };

  const handleSubmit = () => {
    const parsedAmount = parseAmount(amount);

    if (parsedAmount === null) {
      setErrorText('Enter a valid amount greater than 0');
      return;
    }

    if (parsedAmount > balance) {
      setErrorText('Insufficient balance');
      return;
    }

    dispatch(sendBalance(parsedAmount));
    handleClose();
  };

  return (
    <BottomSheet onClose={handleClose}>
      <View style={styles.content}>
        <Text fontSize={21} fontWeight="700">
          Send
        </Text>
        <Text
          color={COLORS.text.secondary}
          fontSize={14}
          style={styles.description}>
          Available: {formatCurrency(balance)}
        </Text>

        <Input
          errorText={errorText}
          keyboardType="decimal-pad"
          label="Amount"
          onChangeText={handleAmountChange}
          placeholder="0.00"
          value={amount}
        />

        <DefaultButton onPress={handleSubmit} text="Send" />
      </View>
    </BottomSheet>
  );
};
