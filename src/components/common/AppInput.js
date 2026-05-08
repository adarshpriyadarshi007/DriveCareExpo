import React, { forwardRef, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';

import { Ionicons, FontAwesome } from '@expo/vector-icons';
import Theme from '../../constants/Theme';

const AppInput = forwardRef(
  (
    {
      label,
      value,
      onChangeText,
      placeholder,
      secureTextEntry = false,
      keyboardType = 'default',

      // Styling
      style,
      inputStyle,
      containerStyle,
      labelStyle,

      // Features
      icon,
      rightIcon,
      error,
      editable = true,
      multiline = false,
      numberOfLines = 1,
      maxLength,

      // Events
      onFocus,
      onBlur,
      onPressRightIcon,

      // States
      focused = false,

      // TextInput Props
      ...rest
    },
    ref
  ) => {
    const renderIcon = currentIcon => {
      if (!currentIcon) return null;

      // Custom React element
      if (React.isValidElement(currentIcon)) {
        return currentIcon;
      }

      const IconComponent =
        currentIcon.type === 'font-awesome'
          ? FontAwesome
          : Ionicons;

      return (
        <IconComponent
          name={currentIcon.name}
          size={currentIcon.size || 20}
          color={
            error
              ? Theme.errorColor
              : currentIcon.color || Theme.mutedTextColor
          }
        />
      );
    };

    const containerStyles = useMemo(
      () => [
        styles.inputContainer,
        focused && styles.inputFocused,
        error && styles.inputError,
        !editable && styles.inputDisabledContainer,
        multiline && styles.multilineContainer,
        containerStyle,
      ],
      [
        focused,
        error,
        editable,
        multiline,
        containerStyle,
      ]
    );

    return (
      <View style={[styles.wrapper, style]}>
        {!!label && (
          <Text style={[styles.label, labelStyle]}>
            {label}
          </Text>
        )}

        <View style={containerStyles}>
          {/* Left Icon */}
          {icon && (
            <View style={styles.leftIconWrapper}>
              {renderIcon(icon)}
            </View>
          )}

          {/* Input */}
          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={Theme.placeholderColor}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            editable={editable}
            multiline={multiline}
            maxLength={maxLength}
            numberOfLines={multiline ? numberOfLines : 1}
            autoCapitalize="none"
            autoCorrect={false}
            selectionColor={Theme.primaryColor}
            onFocus={onFocus}
            onBlur={onBlur}
            style={[
              styles.input,
              multiline && styles.inputMultiline,
              !editable && styles.inputDisabled,
              inputStyle,
            ]}
            {...rest}
          />

          {/* Right Icon */}
          {rightIcon && (
            <Pressable
              onPress={onPressRightIcon}
              style={styles.rightIconWrapper}
              hitSlop={10}
            >
              {renderIcon(rightIcon)}
            </Pressable>
          )}
        </View>

        {!!error && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}
      </View>
    );
  }
);

export default AppInput;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginVertical: Theme.spacingSm,
  },

  label: {
    marginBottom: Theme.spacingXs,
    color: Theme.textColor,
    fontSize: Theme.fontSizeSm,
    fontFamily: Theme.fontFamily,
    fontWeight: Theme.fontWeightBold,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    width: '100%',
    minHeight: 52,

    borderWidth: 1,
    borderColor: Theme.borderColor,
    borderRadius: Theme.borderRadiusMd,

    backgroundColor: Theme.surfaceColor,

    overflow: 'hidden',
  },

  inputFocused: {
    borderColor: Theme.primaryColor,
    borderWidth: 1.5,
  },

  inputError: {
    borderColor: Theme.errorColor,
  },

  inputDisabledContainer: {
    backgroundColor: Theme.backgroundColor,
    opacity: 0.6,
  },

  multilineContainer: {
    alignItems: 'flex-start',
    paddingVertical: Theme.spacingSm,
  },

  leftIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',

    paddingHorizontal: Theme.spacingMd,

    borderRightWidth: 1,
    borderRightColor: Theme.borderColor,
  },

  rightIconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',

    paddingHorizontal: Theme.spacingMd,
  },

  input: {
    flex: 1,

    height: 52,

    paddingHorizontal: Theme.spacingMd,

    color: Theme.textColor,
    fontSize: Theme.fontSizeMd,
    fontFamily: Theme.fontFamily,
  },

  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: Theme.spacingSm,
  },

  inputDisabled: {
    color: Theme.mutedTextColor,
  },

  errorText: {
    marginTop: Theme.spacingXs,

    color: Theme.errorColor,
    fontSize: Theme.fontSizeXs,
    fontFamily: Theme.fontFamily,
  },
});