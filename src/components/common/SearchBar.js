import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Theme from '../../constants/Theme.js';

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search...',
  style,
  onSubmit,
  loading = false,
}) {
  return (
    <View style={[styles.container, style]}>
      <Ionicons name="search" size={18} color={Theme.mutedTextColor} style={styles.searchIcon} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Theme.placeholderColor}
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
      />
      {loading && (
        <ActivityIndicator size="small" color={Theme.mutedTextColor} style={styles.rightSlot} />
      )}
      {!loading && value?.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')} style={styles.rightSlot} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="close-circle" size={18} color={Theme.mutedTextColor} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.surfaceColor,
    borderWidth: Theme.borderWidthThin,
    borderColor: Theme.borderColor,
    borderRadius: Theme.borderRadiusMd,
    paddingHorizontal: Theme.spacingMd,
    paddingVertical: Theme.spacingSm,
  },
  searchIcon: {
    marginRight: Theme.spacingSm,
  },
  input: {
    flex: 1,
    fontSize: Theme.fontSizeMd,
    color: Theme.textColor,
    fontFamily: Theme.fontFamily,
    paddingVertical: 0,
  },
  rightSlot: {
    marginLeft: Theme.spacingSm,
  },
});