import React from 'react';
import { Text } from 'react-native';

import ScreenContainer from '../components/ScreenContainer';
import { useTranslate } from '../i18n/useTranslate';

export default function ChildDashboardScreen() {
  const { t } = useTranslate();

  return (
    <ScreenContainer>
      <Text>{t('dashboard.childTitle')}</Text>
    </ScreenContainer>
  );
}
