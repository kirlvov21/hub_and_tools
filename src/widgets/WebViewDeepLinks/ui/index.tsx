import React from 'react';
import {View} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {BRANDS, Brand, BrandWebViewButton} from '@entities/Brand';

import {RootStackParamList} from '@shared/config/types/navigation/RootStackParams';

import {useStyles} from './styles';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const WebViewDeepLinks: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const styles = useStyles();

  const handleBrandPress = (brand: Brand) => {
    navigation.navigate('WebViewScreen', {
      url: brand.url,
      title: brand.name,
    });
  };

  return (
    <View style={styles.list}>
      {BRANDS.map(brand => (
        <BrandWebViewButton
          key={brand.id}
          brand={brand}
          onPress={handleBrandPress}
        />
      ))}
    </View>
  );
};
