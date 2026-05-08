import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import Theme from '../../constants/Theme.js';

export default function ScreenWrapper({ children, style, backgroundColor = Theme.surfaceColor, statusBarStyle = 'dark-content' }) {
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor }]}>
      <StatusBar barStyle={statusBarStyle} backgroundColor={backgroundColor} />
      <View style={[styles.container, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: Theme.spacingMd,
    paddingVertical: Theme.spacingSm,
  },
});