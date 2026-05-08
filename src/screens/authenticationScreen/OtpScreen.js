import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';

import Theme from '../../constants/Theme';
import AppButton from '../../components/common/AppButton';
import AppHeader from '../../components/common/AppHeader';
import ScreenWrapper from '../../components/common/ScreenWrapper';
import AppAlert from '../../components/common/AppAlert';

const OTP_LENGTH = 4;
const RESEND_SECONDS = 60;

export default function OtpScreen({ navigation, route }) {
  const phoneNumber =
    route?.params?.phoneNumber || '+91 98765 43210';

  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(RESEND_SECONDS);
  const [loading, setLoading] = useState(false);

  const [alert, setAlert] = useState({
    visible: false,
    message: '',
  });

  const inputRefs = useRef([]);

  const otpValue = otp.join('');

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  /* ---------------- ALERT ---------------- */
  function showError(message) {
    setAlert({
      visible: true,
      message,
    });
  }

  /* ---------------- OTP CHANGE ---------------- */
  function handleOtpChange(text, index) {
    const clean = text.replace(/[^0-9]/g, '');

    const newOtp = [...otp];

    // Paste support (user pastes full OTP)
    if (clean.length > 1) {
      const split = clean.split('').slice(0, OTP_LENGTH);

      setOtp(split.concat(Array(OTP_LENGTH - split.length).fill('')));

      const nextIndex = split.length < OTP_LENGTH ? split.length : OTP_LENGTH - 1;
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    newOtp[index] = clean;
    setOtp(newOtp);

    if (clean && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  /* ---------------- BACKSPACE HANDLING ---------------- */
  function handleKeyPress(e, index) {
    if (
      e.nativeEvent.key === 'Backspace' &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  /* ---------------- VERIFY ---------------- */
  async function handleVerify() {
    if (otpValue.length !== OTP_LENGTH) {
      showError('Please enter the complete OTP.');
      return;
    }

    try {
      setLoading(true);

      console.log('OTP:', otpValue);

      // API CALL HERE

      // navigation.navigate('Home');

    } catch (err) {
      showError('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  /* ---------------- RESEND ---------------- */
  function handleResend() {
    if (timer > 0) return;

    console.log('Resending OTP...');
    setTimer(RESEND_SECONDS);

    // API CALL HERE
  }

  /* ---------------- UI ---------------- */
  return (
    <ScreenWrapper backgroundColor={Theme.backgroundColor}>
      <AppAlert
        visible={alert.visible}
        title="Error"
        message={alert.message}
        onDismiss={() =>
          setAlert({ visible: false, message: '' })
        }
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* IMAGE */}
        <View style={styles.imageContainer}>
          <Image
            // source={require('../../assets/otpvarification.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* HEADER */}
        <AppHeader
          title="Verify Your Number"
          subtitle="Enter the 4-digit code sent to"
        
        />

        {/* PHONE */}
        <View style={styles.phoneRow}>
          <Text style={styles.phoneText}>{phoneNumber}</Text>

          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* OTP BOXES */}
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputRefs.current[index] = ref)}
              value={digit}
              onChangeText={text =>
                handleOtpChange(text, index)
              }
              onKeyPress={e =>
                handleKeyPress(e, index)
              }
              keyboardType="number-pad"
              maxLength={OTP_LENGTH}
              style={styles.otpBox}
              textAlign="center"
              autoFocus={index === 0}
            />
          ))}
        </View>

        {/* RESEND */}
        <View style={styles.resendRow}>
          <Text style={styles.resendText}>
            Didn’t receive code?
          </Text>

          <TouchableOpacity onPress={handleResend}>
            <Text
              style={[
                styles.resendLink,
                timer > 0 && styles.disabled,
              ]}
            >
              {timer > 0
                ? `Resend in 00:${String(timer).padStart(2, '0')}`
                : 'Resend'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* BUTTON */}
        <AppButton
          buttonName={loading ? 'Verifying...' : 'Verify & Continue'}
          buttonThemeType="primary"
          onPress={handleVerify}
        />

        {/* HELP TEXT */}
        <Text style={styles.helpText}>
          If you didn’t receive the code, check your number or try again.
        </Text>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Theme.spacingLg,
  },

  imageContainer: {
    alignItems: 'center',
    marginBottom: Theme.spacingMd,
  },

  image: {
    width: 150,
    height: 150,
  },

  phoneRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Theme.spacingXl,
  },

  phoneText: {
    fontSize: Theme.fontSizeMd,
    fontWeight: Theme.fontWeightMedium,
    color: Theme.textColor,
  },

  editText: {
    marginLeft: Theme.spacingSm,
    color: Theme.primaryColor,
    fontWeight: '700',
  },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacingXl,
  },

  otpBox: {
    width: 60,
    height: 60,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Theme.borderColor,
    backgroundColor: Theme.surfaceColor,
    fontSize: 22,
    fontWeight: '700',
    color: Theme.textColor,
    textAlign:'center'
  },

  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Theme.spacingLg,
  },

  resendText: {
    color: Theme.mutedTextColor,
    fontSize: Theme.fontSizeSm,
  },

  resendLink: {
    color: Theme.primaryColor,
    fontWeight: '700',
  },

  disabled: {
    opacity: 0.5,
  },

  helpText: {
    marginTop: Theme.spacingLg,
    textAlign: 'center',
    color: Theme.mutedTextColor,
    fontSize: Theme.fontSizeSm,
  },
});