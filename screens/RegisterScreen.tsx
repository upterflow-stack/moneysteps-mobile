import React from 'react';
import { Text } from 'react-native';

import ScreenContainer from '../components/ScreenContainer';
import { useTranslate } from '../i18n/useTranslate';

export default function RegisterScreen() {
  const { t } = useTranslate();

  return (
    <ScreenContainer>
      <Text>{t('auth.registerTitle')}</Text>
    </ScreenContainer>
  );
}
