import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Theme from '../../constants/Theme.js';
import AppButton from './AppButton.js';

export default function ErrorView({ icon, title, subtitle, onRetry, style }) {
  return (
    <View style={[styles.container, style]}>
      {icon && <View style={styles.iconWrapper}>{icon}</View>}
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {onRetry && (
        <AppButton buttonName="Retry" buttonThemeType="primary" onPress={onRetry} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.spacingLg,
  },
  iconWrapper: {
    marginBottom: Theme.spacingMd,
  },
  title: {
    fontSize: Theme.fontSizeLg,
    fontWeight: Theme.fontWeightBold,
    color: Theme.errorColor,
    textAlign: 'center',
    marginBottom: Theme.spacingSm,
  },
  subtitle: {
    fontSize: Theme.fontSizeMd,
    color: Theme.mutedTextColor,
    textAlign: 'center',
    marginBottom: Theme.spacingMd,
  },
});