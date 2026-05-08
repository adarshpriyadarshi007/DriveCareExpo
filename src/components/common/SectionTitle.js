import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Theme from '../../constants/Theme.js';

export default function SectionTitle({ title, subtitle, style }) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Theme.spacingMd,
  },
  title: {
    fontSize: Theme.fontSizeLg,
    fontWeight: Theme.fontWeightBold,
    color: Theme.textColor,
    fontFamily: Theme.fontFamilyBold,
  },
  subtitle: {
    fontSize: Theme.fontSizeMd,
    color: Theme.mutedTextColor,
    fontFamily: Theme.fontFamily,
    marginTop: Theme.spacingXs,
  },
});