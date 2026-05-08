import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import Theme from '../../constants/Theme';

export default function AppLoader({ size = 'large', color = Theme.primaryColor, style }) {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.spacingMd,
  },
});