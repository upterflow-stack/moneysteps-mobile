import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Button, Text } from 'react-native';

import ScreenContainer from '../components/ScreenContainer';
import { useAppContext } from '../context-or-store/AppContext';
import { useTranslate } from '../i18n/useTranslate';
import type { AppStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'ParentDashboard'>;

export default function ParentDashboardScreen({ navigation }: Props) {
  const { t } = useTranslate();
  const { logout } = useAppContext();

  return (
    <ScreenContainer>
      <Text>{t('dashboard.parentTitle')}</Text>
      <Button title={t('dashboard.goChild')} onPress={() => navigation.navigate('ChildDashboard')} />
      <Button title={t('dashboard.logout')} onPress={logout} />
    </ScreenContainer>
  );
}
