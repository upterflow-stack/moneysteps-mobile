import React from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '../constants/colors';

type Props = {
  children: React.ReactNode;
};

export default function ScreenContainer({ children }: Props) {
  return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
    gap: 12,
    justifyContent: 'center'
  }
});
