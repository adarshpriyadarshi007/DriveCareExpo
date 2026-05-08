import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Theme from '../../constants/Theme.js';
import AppButton from './AppButton.js';

export default function EmptyState({
  icon,
  title,
  subtitle,
  style,
  actionLabel,
  onAction,
}) {
  return (
    <View style={[styles.container, style]}>
      {icon && <View style={styles.icon}>{icon}</View>}
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {actionLabel && onAction && (
        <View style={styles.actionWrapper}>
          <AppButton buttonName={actionLabel} buttonThemeType="primary" onPress={onAction} />
        </View>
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
  icon: {
    marginBottom: Theme.spacingMd,
  },
  title: {
    fontSize: Theme.fontSizeLg,
    fontWeight: Theme.fontWeightBold,
    color: Theme.textColor,
    textAlign: 'center',
    marginBottom: Theme.spacingSm,
  },
  subtitle: {
    fontSize: Theme.fontSizeMd,
    color: Theme.mutedTextColor,
    textAlign: 'center',
  },
  actionWrapper: {
    marginTop: Theme.spacingLg,
    width: '60%',
  },
});