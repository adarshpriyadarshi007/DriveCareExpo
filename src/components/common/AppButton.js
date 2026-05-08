import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import Theme from '../../constants/Theme.js';

export default function AppButton({
  buttonName,
  buttonThemeType = 'primary',
  onPress,
  icon,
  loading = false,
  disabled = false,
  style,
}) {
  const isDisabled = disabled || loading;

  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) return icon;
    const iconStyle = [styles.icon, styles[`${buttonThemeType}Icon`]];
    return icon.type === 'font-awesome'
      ? <FontAwesome name={icon.name} size={icon.size} style={iconStyle} />
      : <Ionicons name={icon.name} size={icon.size} style={iconStyle} />;
  };

  return (
    <TouchableOpacity
      style={[
        styles.baseBtn,
        styles[buttonThemeType],
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={buttonThemeType === 'light' || buttonThemeType === 'secondary'
            ? Theme.darkColor
            : Theme.lightColor}
        />
      ) : (icon ? (
        <View style={styles.buttonContent}>
          {renderIcon()}
          <Text style={[styles.btnText, styles[`${buttonThemeType}Text`]]}>{buttonName}</Text>
        </View>
      ) : (
        <Text style={[styles.btnText, styles[`${buttonThemeType}Text`]]}>{buttonName}</Text>
      ))}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  baseBtn: {
    padding: 12,
    borderRadius: Theme.borderRadiusMd,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Theme.spacingSm,
    width: '100%',
    borderWidth: Theme.borderWidthThin,
    borderStyle: 'solid',
    minHeight: 46,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: Theme.spacingSm,
  },
  btnText: {
    fontSize: Theme.fontSizeMd,
    // fontWeight: Theme.fontWeightBold,
  },
  disabled: {
    opacity: 0.5,
  },

  // Theme variants — backgrounds + borders
  primary: {
    backgroundColor: Theme.primaryColor,
    borderColor: Theme.primaryColor,
  },
  secondary: {
    backgroundColor: Theme.secondaryColor,
    borderColor: Theme.secondaryColor,
  },
  light: {
    backgroundColor: Theme.lightColor,
    borderColor: Theme.borderColor,
  },
  dark: {
    backgroundColor: Theme.darkColor,
    borderColor: Theme.darkColor,
  },
  danger: {
    backgroundColor: Theme.dangerColor,
    borderColor: Theme.dangerColor,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: Theme.primaryColor,
    borderWidth: Theme.borderWidthRegular,
  },

  // Text colors
  primaryText: { color: Theme.lightColor },
  secondaryText: { color: Theme.darkColor },
  lightText: { color: Theme.darkColor },
  darkText: { color: Theme.lightColor },
  dangerText: { color: Theme.lightColor },
  outlineText: { color: Theme.primaryColor },

  // Icon colors
  primaryIcon: { color: Theme.lightColor },
  secondaryIcon: { color: Theme.darkColor },
  lightIcon: { color: Theme.darkColor },
  darkIcon: { color: Theme.lightColor },
  dangerIcon: { color: Theme.lightColor },
  outlineIcon: { color: Theme.primaryColor },
});