import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Theme from '../../constants/Theme';

const TYPE_COLORS = {
  default: Theme.primaryColor,
  success: Theme.successColor,
  danger: Theme.dangerColor,
  warning: Theme.warningColor,
  info: Theme.infoColor,
};

export default function AppAlert({
  visible,
  title,
  message,
  onDismiss,
  buttonText = 'OK',
  onCancel,
  cancelText = 'Cancel',
  type = 'default',
}) {
  const accentColor = TYPE_COLORS[type] || TYPE_COLORS.default;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <View style={styles.overlay}>
        <View style={[styles.alertContainer, { borderTopColor: accentColor }]}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={[styles.actions, onCancel && styles.actionsRow]}>
            {onCancel && (
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={onCancel}
              >
                <Text style={[styles.buttonText, styles.cancelButtonText]}>{cancelText}</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.button, { backgroundColor: accentColor }]}
              onPress={onDismiss}
            >
              <Text style={styles.buttonText}>{buttonText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Theme.spacingXl,
  },
  alertContainer: {
    width: '100%',
    backgroundColor: Theme.backgroundColor,
    borderRadius: Theme.borderRadiusMd,
    padding: Theme.spacingXl,
    maxWidth: 320,
    alignItems: 'center',
    borderTopWidth: 4,
  },
  title: {
    width: '100%',
    fontSize: Theme.fontSizeLg,
    fontWeight: Theme.fontWeightBold,
    color: Theme.darkColor,
    marginBottom: Theme.spacingMd,
    textAlign: 'center',
  },
  message: {
    fontSize: Theme.fontSizeMd,
    color: Theme.textColor,
    marginBottom: Theme.spacingXl,
    textAlign: 'center',
    lineHeight: Theme.lineHeightMd,
  },
  actions: {
    width: '100%',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Theme.spacingSm,
  },
  button: {
    flex: 1,
    backgroundColor: Theme.primaryColor,
    paddingVertical: Theme.spacingSm,
    paddingHorizontal: Theme.spacingMd,
    borderRadius: Theme.borderRadiusSm,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    borderWidth: Theme.borderWidthRegular,
    borderColor: Theme.borderColor,
  },
  buttonText: {
    color: Theme.lightColor,
    fontSize: Theme.fontSizeMd,
    fontWeight: Theme.fontWeightBold,
  },
  cancelButtonText: {
    color: Theme.textColor,
  },
});