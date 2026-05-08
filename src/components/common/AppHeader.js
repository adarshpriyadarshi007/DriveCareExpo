import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../../constants/Theme.js';

export default function AppHeader({
  title,
  subtitle,
  style,
  onBack,
  rightAction,
}) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backButton} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="arrow-back" size={24} color={Theme.darkColor} />
          </TouchableOpacity>
        )}
        <View style={styles.textBlock}>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
        </View>
        {rightAction && (
          <View style={styles.rightAction}>{rightAction}</View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: Theme.spacingLg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: Theme.spacingSm,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    fontSize: Theme.fontSizeXl,
    fontWeight: Theme.fontWeightBold,
    color: Theme.darkColor,
    fontFamily: Theme.fontFamilyBold,
  },
  subtitle: {
    // marginTop: Theme.spacingXs,
    fontSize: Theme.fontSizeMd,
    color: Theme.mutedTextColor,
    fontFamily: Theme.fontFamily,
  },
  rightAction: {
    marginLeft: Theme.spacingSm,
  },
});