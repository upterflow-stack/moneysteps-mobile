import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Button, Text } from 'react-native';

import ScreenContainer from '../components/ScreenContainer';
import { useAppContext } from '../context-or-store/AppContext';
import { useTranslate } from '../i18n/useTranslate';
import type { AuthStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const { t } = useTranslate();
  const { login } = useAppContext();

  return (
    <ScreenContainer>
      <Text>{t('auth.loginTitle')}</Text>
      <Button title={t('auth.loginButton')} onPress={login} />
      <Button title={t('auth.registerButton')} onPress={() => navigation.navigate('Register')} />
    </ScreenContainer>
  );
}
